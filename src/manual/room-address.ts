// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import { rooms } from '../../content/spec001/world.json';

export function atlasHash(roomId: string) {
  const room = rooms.find(entry => entry.id === roomId);
  return room ? '#atlas/' + room.shortId : '#atlas';
}

export function roomAtHash(hash: string) {
  return rooms.find(room => hash === '#atlas/' + room.shortId)?.id;
}
