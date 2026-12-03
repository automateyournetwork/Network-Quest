// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import { atlasHash } from '../manual/room-address';

// Each FAQ chapter starts with this unique, searchable line prefix.
const walkthroughHeadings: Record<string, string> = {
  R01: '[W01] R01', R02: '[W01] R01', R03: '[W03] R03', R04: '[W03] R03',
  R05: '[W05] R05', R06: '[W05] R05', R07: '[W07] R07', R08: '[W07] R07',
  R09: '[W09] R09', R10: '[W09] R09', R11: '[W11] R11', R12: '[W12] R12',
};

export function createGuideLinks(doc: Document) {
  const element = doc.createElement('nav');
  element.className = 'nq-guide-links';
  element.setAttribute('aria-label', 'Guide links');
  const note = doc.createElement('p');
  note.textContent = 'Guides open in a new tab. Return here to keep playing.';
  element.append(note);
  function add(label: string, path: string) {
    const link = doc.createElement('a');
    link.textContent = label;
    link.href = import.meta.env.BASE_URL + path;
    link.target = '_blank';
    link.rel = 'noopener';
    element.append(link);
    return link;
  }
  const roomLink = add('Open this room in the field guide', 'manual/#atlas');
  roomLink.hidden = true;
  add('Field guide & maps', 'manual/');
  add('ASCII walkthrough (spoilers)', 'guides/network-quest-faq.txt');
  const lookup = doc.createElement('p');
  lookup.hidden = true;
  element.append(lookup);
  return { element, setRoom(id: string | null) {
    roomLink.hidden = !id;
    if (id) roomLink.hash = atlasHash(id);
    const heading = id && walkthroughHeadings[id.split(':')[1] ?? ''];
    lookup.hidden = !heading;
    lookup.textContent = heading ? 'In the FAQ, find “' + heading + '” for this room.' : '';
  } };
}
