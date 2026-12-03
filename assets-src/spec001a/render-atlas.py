# Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
"""Render the manual's room illustrations from the episode's editable Blender scenes.

Run from any directory with Blender 5.2 and cwebp on PATH:
blender -b --factory-startup --disable-autoexec -noaudio --python-exit-code 1 --python assets-src/spec001a/render-atlas.py
"""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content/spec001"
EXPORT = ROOT / "public/guides/rooms"


def load(path):
    return json.loads(path.read_text())


def file_record(path):
    return {
        "path": path.relative_to(ROOT).as_posix(),
        "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
    }


def compose_lift(scene, stage, bindings):
    # The lift's shared native file contains its architecture and ten props.
    # The apprentice, Photon and three registered artwork layers ship separately.
    sources = []
    for model in stage["models"]:
        if not model["character"]:
            continue
        path = ROOT / bindings[model["assetId"]]
        sources.append(path)
        before = set(scene.objects)
        bpy.ops.import_scene.gltf(filepath=str(path))
        added = set(scene.objects) - before
        roots = [obj for obj in added if obj.parent not in added]
        if not roots or not any(obj.type == "MESH" for obj in added):
            raise ValueError(f"Missing geometry in {path.name}")
        x, y, z = model["position"]
        for obj in roots:
            obj.location += Vector((x, -z, y))

    nodes = bpy.data.node_groups.new("Atlas lift composition", "CompositorNodeTree")
    nodes.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    scene.compositing_node_group = nodes
    layers = {layer["plane"]: layer["assetId"] for layer in stage["layers"]}
    previous = None
    for plane in ("background", "midground", "models", "foreground"):
        if plane == "models":
            image = nodes.nodes.new("CompositorNodeRLayers").outputs["Image"]
        else:
            path = ROOT / bindings[layers[plane]]
            sources.append(path)
            source = nodes.nodes.new("CompositorNodeImage")
            source.image = bpy.data.images.load(str(path))
            scale = nodes.nodes.new("CompositorNodeScale")
            scale.inputs["Type"].default_value = "Render Size"
            nodes.links.new(source.outputs["Image"], scale.inputs["Image"])
            image = scale.outputs["Image"]
        if previous is not None:
            over = nodes.nodes.new("CompositorNodeAlphaOver")
            nodes.links.new(previous, over.inputs["Background"])
            nodes.links.new(image, over.inputs["Foreground"])
            image = over.outputs[0]
        previous = image
    nodes.links.new(previous, nodes.nodes.new("NodeGroupOutput").inputs[0])
    return sources


def render(room, work):
    code = room["shortId"]
    native = ROOT / f"assets-src/rooms/{code}.blend"
    presentation = CONTENT / f"presentation/{code}.json"
    stage = load(presentation)
    bpy.ops.wm.open_mainfile(filepath=str(native))
    scene = bpy.context.scene
    camera = scene.camera
    def native_point(xyz):
        x, y, z = xyz
        return Vector((x, -z, y))

    frame = stage["camera"]
    eye = native_point(frame["position"])
    forward = camera.matrix_world.to_quaternion() @ Vector((0, 0, -1))
    if (camera.data.type != "ORTHO" or abs(camera.data.ortho_scale - frame["plateSpan"][0]) > .001
            or (camera.matrix_world.translation - eye).length > .001
            or (forward - (native_point(frame["target"]) - eye).normalized()).length > .001):
        raise ValueError(f"{code} camera differs from the landmark projection")
    sources = [native, presentation]
    if code == "R01":
        room_file = CONTENT / "rooms/R01.json"
        sources.append(room_file)
        bindings = {item["assetId"]: item["exportPath"] for item in load(room_file)["mediaBindings"]}
        sources += compose_lift(scene, stage, bindings)

    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.resolution_percentage = 100
    png = work / f"{code}.png"
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(png)
    bpy.ops.render.render(write_still=True)
    files = []
    for name, resize in [(code, []), (code + "-thumb", ["-resize", "208", "117"])]:
        image = work / (name + ".webp")
        subprocess.run(["cwebp", "-quiet", "-q", "87", *resize, str(png), "-o", str(image)], check=True)
        files.append({"path": "public/guides/rooms/" + image.name, "sha256": hashlib.sha256(image.read_bytes()).hexdigest()})
    return {"room": room["id"], "sources": [file_record(path) for path in sources], "exports": files}


def main():
    EXPORT.mkdir(parents=True, exist_ok=True)
    # Stage the whole edition. A failed render leaves the prior illustrations available.
    with tempfile.TemporaryDirectory(dir=Path(__file__).resolve().parent) as directory:
        work = Path(directory)
        rooms = [render(room, work) for room in load(CONTENT / "world.json")["rooms"]]
        for record in rooms:
            for image in record["exports"]:
                path = ROOT / image["path"]
                os.replace(work / path.name, path)
        manifest = {"blender": bpy.app.version_string, "credit": "Network Quest / John Capobianco",
                    "license": "CC BY 4.0 to the extent the project controls the source rights",
                    "generator": file_record(Path(__file__).resolve()), "rooms": rooms}
        path = work / "room-plates.json"
        path.write_text(json.dumps(manifest, indent=2) + "\n")
        os.replace(path, ROOT / "assets-src/spec001a/room-plates.json")


main()
