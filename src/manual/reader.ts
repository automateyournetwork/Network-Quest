// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import './reader.css';
import { chapters, type ManualChapter } from './chapters';
import { createAtlas } from './atlas';
import { atlasHash, roomAtHash } from './room-address';
import { initialLocation } from '../../content/spec001/world.json';
import { renderBench } from './bench';

const book = document.querySelector<HTMLDivElement>('#book')!;
const cover = book.querySelector<HTMLElement>('.title-spread')!;
const canonicalTitle = document.title;
const contents = document.querySelector<HTMLDialogElement>('#contents')!;
const contentsList = document.querySelector<HTMLOListElement>('#contents-list')!;
const previous = document.querySelector<HTMLButtonElement>('#prev')!;
const next = document.querySelector<HTMLButtonElement>('#next')!;
const view = document.querySelector<HTMLButtonElement>('#view-button')!;
const pager = document.querySelector<HTMLElement>('.pager')!;
const position = document.querySelector<HTMLElement>('#reading-position')!;
const progress = document.querySelector<HTMLElement>('#page-status')!;
const toolbar = document.querySelector<HTMLElement>('.toolbar')!;
const colophon: ManualChapter = {
  id: 'colophon', title: 'Edition & credits', section: 'Endpapers', render() {
    const note = document.createElement('div');
    note.className = 'colophon';
    note.innerHTML = `<p>Volume I accompanies <cite>Network Quest: The Underworld</cite>. This December 2026 edition covers the Physical Layer, from the Arrival Lift to the Iron Threshold.</p>
      <p>The atlas follows the game’s room exits and scene records. The room illustrations were rendered from the game’s Blender scenes. Portraits and field plates come from the adventure. The frontispiece is an original AI-generated illustration made for this edition.</p>
      <p>Game and guide © 2026 John Capobianco. Original writing and art are shared under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a> to the extent the project controls those rights. Original reader code is licensed under Apache 2.0.</p>
      <p><a href="../credits/media.html">Game media credits</a> · <a href="../credits/notices.txt">Third-party notices</a></p>`;
    return note;
  }
};
const pages: readonly ManualChapter[] = [
  { id: 'title', title: 'Title spread', section: 'Front matter', render: () => cover },
  ...chapters.slice(0, 2),
  { id: 'atlas', title: 'Atlas of the Underworld', section: 'Maps & layouts', render() {
    atlas = createAtlas(atlasRoom, id => {
      atlasRoom = id;
      const hash = atlasHash(id);
      if (location.hash !== hash) history.pushState(null, '', hash);
      selected = pages.findIndex(page => page.id === 'atlas');
      markPosition();
    });
    return atlas.element;
  } },
  ...chapters.slice(2, 3),
  { id: 'bench', title: 'The inspection bench', section: 'Fieldcraft', render: renderBench },
  ...chapters.slice(3), colophon
];
let atlas: ReturnType<typeof createAtlas> | undefined;
let atlasRoom = initialLocation.roomId;
const turnButton = document.querySelector<HTMLButtonElement>('#contents-button')!;
let selected = 0;
let continuous = false;
let stopTurn: (() => void) | undefined;
let navigationSerial = 0;

function pageFromHash() {
  const hash = location.hash.startsWith('#atlas/') ? '#atlas' : location.hash;
  const index = pages.findIndex(page => '#' + page.id === hash);
  return Math.max(0, index);
}

function renderPage(page: ManualChapter, index: number) {
  if (page.id === 'title') return cover;
  const sheet = document.createElement('article');
  sheet.className = 'chapter-sheet';
  sheet.dataset['chapter'] = page.id;
  const header = document.createElement('div');
  header.className = 'paper-head';
  const section = document.createElement('span');
  section.textContent = page.section;
  const folio = document.createElement('span');
  folio.textContent = 'Folio ' + String(index).padStart(2, '0');
  header.append(section, folio);
  const title = document.createElement(continuous ? 'h2' : 'h1');
  title.id = 'heading-' + page.id;
  title.tabIndex = -1;
  title.textContent = page.title;
  sheet.setAttribute('aria-labelledby', title.id);
  sheet.append(header, title, page.render());
  return sheet;
}

function markPosition() {
  const page = pages[selected]!;
  position.textContent = 'Volume I  /  The Physical Layer';
  progress.textContent = page.title + '  ·  ' + (selected + 1) + ' of ' + pages.length;
  previous.disabled = selected === 0;
  next.disabled = selected === pages.length - 1;
  pager.hidden = continuous;
  view.setAttribute('aria-pressed', String(continuous));
  for (const link of contentsList.querySelectorAll('a')) {
    if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  document.title = selected === 0 ? canonicalTitle : page.title + ' · The Underworld Field Guide';
}

function focusChapter() {
  const heading = selected ? document.getElementById('heading-' + pages[selected]!.id) : cover.querySelector('h1');
  heading?.focus({ preventScroll: true });
  const element = continuous ? heading : toolbar;
  element?.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function focusReadingPosition() {
  if (atlas && roomAtHash(location.hash)) atlas.focusRoom();
  else focusChapter();
}

function showPage(index: number, moveFocus: boolean, animate = false) {
  const old = selected;
  const serial = ++navigationSerial;
  stopTurn?.();
  selected = index;
  const page = pages[selected]!;
  if (!continuous) {
    atlas = undefined;
    book.replaceChildren(renderPage(page, index));
  }
  markPosition();
  if (moveFocus) focusChapter();
  if (animate && !continuous && old !== index && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    void import('./page-turn').then(({ turnLeaf }) => {
      if (serial === navigationSerial) stopTurn = turnLeaf(book, index > old, pages[old]!.title, old === 0 ? cover.querySelector('img') : null);
    }).catch(() => { /* The HTML chapter is already available. */ });
  }
}

function navigate(index: number) {
  const page = pages[index];
  if (!page) return;
  const hash = page.id === 'atlas' && atlasRoom !== initialLocation.roomId ? atlasHash(atlasRoom) : '#' + page.id;
  if (location.hash !== hash) history.pushState(null, '', hash);
  showPage(index, true, true);
}

function setContinuous(enabled: boolean, focus: boolean) {
  continuous = enabled;
  ++navigationSerial;
  stopTurn?.();
  book.classList.toggle('continuous', enabled);
  atlas = undefined;
  if (enabled) book.replaceChildren(...pages.map(renderPage));
  else book.replaceChildren(renderPage(pages[selected]!, selected));
  markPosition();
  if (focus) focusReadingPosition();
}

for (const [index, page] of pages.entries()) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.href = '#' + page.id;
  const name = document.createElement('span');
  name.textContent = page.title;
  const number = document.createElement('span');
  number.textContent = index ? String(index).padStart(2, '0') : 'i';
  link.append(name, number); li.append(link); contentsList.append(li);
}
document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
  if (!(target instanceof HTMLAnchorElement) || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const index = pages.findIndex(page => '#' + page.id === target.hash);
  if (index < 0) return;
  event.preventDefault();
  if (contents.open) contents.close();
  navigate(index);
});
turnButton.addEventListener('click', () => contents.showModal());
document.querySelector('#close-contents')!.addEventListener('click', () => contents.close());
previous.addEventListener('click', () => navigate(selected - 1));
next.addEventListener('click', () => navigate(selected + 1));
view.addEventListener('click', () => setContinuous(!continuous, true));
function readAddress(moveFocus: boolean) {
  const room = roomAtHash(location.hash);
  if (location.hash === '#atlas' || location.hash.startsWith('#atlas/')) {
    atlasRoom = room ?? initialLocation.roomId;
    if (!room && location.hash !== '#atlas') history.replaceState(null, '', '#atlas');
    if (continuous) atlas?.selectRoom(atlasRoom);
  }
  showPage(pageFromHash(), false);
  if (moveFocus || room) focusReadingPosition();
}
window.addEventListener('hashchange', () => readAddress(true));
let restoreAfterPrint = false;
window.addEventListener('beforeprint', () => {
  restoreAfterPrint = !continuous;
  if (restoreAfterPrint) setContinuous(true, false);
});
window.addEventListener('afterprint', () => { if (restoreAfterPrint) setContinuous(false, false); });
document.querySelector('.skip')!.addEventListener('click', event => {
  event.preventDefault();
  book.focus({ preventScroll: true });
  book.scrollIntoView({ block: 'start' });
});

// A bookmark made while scrolling the continuous edition points to the leaf being read.
let scrollFrame = 0;
window.addEventListener('scroll', () => {
  if (!continuous || scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    if (!continuous || matchMedia('print').matches) return;
    const readingLine = toolbar.getBoundingClientRect().bottom + 12;
    let index = 0;
    for (const [i, sheet] of Array.from(book.children).entries()) {
      if (sheet.getBoundingClientRect().top > readingLine) break;
      index = i;
    }
    if (index !== selected) {
      selected = index;
      const page = pages[index]!;
      history.replaceState(null, '', page.id === 'atlas' ? atlasHash(atlasRoom) : '#' + page.id);
      markPosition();
    }
  });
}, { passive: true });
toolbar.hidden = false;
readAddress(false);
