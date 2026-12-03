// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { expect, it } from 'vitest';
import world from '../../content/spec001/world.json';
import lift from '../../content/spec001/rooms/R01.json';
import edition from '../../assets-src/spec001a/room-plates.json';
import bench from '../../assets-src/spec001a/bench-plates.json';

const digest = async (file: string) => createHash('sha256').update(await readFile(file)).digest('hex');

it('ships a thumbnail and a full camera render from the current Blender source for every mapped room', async () => {
  expect(edition.generator.sha256).toBe(await digest('assets-src/spec001a/render-atlas.py'));
  expect(edition.rooms.map(room => room.room)).toEqual(world.rooms.map(room => room.id));
  for (const room of edition.rooms) {
    const code = room.room.split(':')[1]!;
    const sources = [`assets-src/rooms/${code}.blend`, `content/spec001/presentation/${code}.json`];
    if (code === 'R01') {
      sources.push('content/spec001/rooms/R01.json', ...lift.mediaBindings
        .filter(asset => ['character-placement', 'background', 'midground', 'foreground'].includes(asset.use))
        .map(asset => asset.exportPath));
    }
    expect(room.sources.map(file => file.path).sort()).toEqual(sources.sort());
    expect(room.exports.map(file => file.path)).toEqual([`public/guides/rooms/${code}.webp`, `public/guides/rooms/${code}-thumb.webp`]);
    for (const file of [...room.sources, ...room.exports]) {
      expect(await digest(file.path), file.path).toBe(file.sha256);
    }
  }
});

it('ships each inspection plate with its current game model, camera and editable source', async () => {
  expect(bench.specimens.map(item => item.id)).toEqual(['PR021', 'PR043', 'PR061']);
  for (const file of [bench.generator, bench.viewer]) expect(await digest(file.path)).toBe(file.sha256);
  for (const item of bench.specimens) {
    const room = JSON.parse(await readFile('content/spec001/rooms/' + item.room + '.json', 'utf8'));
    expect(room.mediaBindings).toContainEqual(expect.objectContaining({
      assetId: 'spec001:ASSET-' + item.id, use: 'prop-placement', exportPath: item.model.path,
    }));
    expect(item.plate.path).toBe('public/guides/bench/' + item.id + '.webp');
    for (const file of [item.source, item.model, item.plate]) expect(await digest(file.path)).toBe(file.sha256);
  }
});
