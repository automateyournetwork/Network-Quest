// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import { readFile } from 'node:fs/promises';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { clickButton, closeFrame, openFrame, tabTo } from './support/adventure-controls';

test.use({
  reducedMotion: 'reduce',
  launchOptions: { args: ['--mute-audio'], firefoxUserPrefs: { 'media.volume_scale': '0.0' } },
});

async function openResource(page: Page, link: Locator): Promise<Page> {
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', /\bnoopener\b/);
  await tabTo(page, link);
  const [resource] = await Promise.all([
    page.context().waitForEvent('page'),
    page.keyboard.press('Enter'),
  ]);
  return resource;
}

test('a guest opens the Echo Cavern guide, foldout and ASCII FAQ and returns to their unsaved notebook', async ({ page, context, baseURL }) => {
  test.setTimeout(90_000);
  const roomName = 'The Echo Cavern';
  const note = 'Echo Cavern field note: measure continuity before trusting the repeater.';
  const roomURL = new URL('manual/#atlas/R04', baseURL).href;
  const pdfURL = new URL('guides/titans-field-sheet.pdf', baseURL).href;
  const faqURL = new URL('guides/network-quest-faq.txt', baseURL).href;
  const storedFAQ = await readFile('public/guides/network-quest-faq.txt');
  const saveWrites: string[] = [];
  context.on('request', request => {
    if (new URL(request.url()).pathname.endsWith('/save') && request.method() !== 'GET') saveWrites.push(request.method());
  });

  await page.goto('./');
  const gameURL = page.url();
  for (const control of ['New Adventure', 'Look', 'Look at power indication', 'Look at link indication',
    'Talk', 'Talk to Photon the Firefly', 'Skip dialogue', 'Use', 'Inspect physical path',
    'Walk', "Walk to The Titan's Workshop", 'Talk', 'Talk to the Titan', 'Skip dialogue',
    'Look', 'Identify known-good endpoints', 'Identify physical path under test', 'Notebook']) {
    await clickButton(page, control);
  }
  await page.getByRole('textbox', { name: 'Hypothesis', exact: true }).fill('Compare the open conductor with a measured intact path.');
  for (const control of ['Pin hypothesis', 'Close notebook', 'Continue as guest', 'Walk', 'Walk to The Copper Warrens',
    'Walk', 'Walk to The Echo Cavern', 'Notebook']) await clickButton(page, control);
  const personalNotes = page.getByRole('textbox', { name: 'Personal notes', exact: true });
  await personalNotes.fill(note);
  await clickButton(page, 'Close notebook');
  await expect(page.getByRole('heading', { name: roomName, exact: true })).toBeVisible();

  const guidesButton = page.getByRole('button', { name: 'Guides', exact: true });
  await tabTo(page, guidesButton);
  await page.keyboard.press('Enter');
  const guides = page.getByRole('dialog', { name: 'Player guides', exact: true });
  const currentRoom = guides.getByRole('link', { name: 'Open this room in the field guide', exact: true });
  await expect(guides.getByRole('link', { name: 'Field guide & maps', exact: true })).toBeVisible();
  await expect(guides.getByRole('link', { name: 'ASCII walkthrough (spoilers)', exact: true })).toBeVisible();
  await expect(guides).toContainText('In the FAQ, find “[W03] R03” for this room.');
  const book = await openResource(page, currentRoom);
  await expect(book).toHaveURL(roomURL);
  await expect(book.getByRole('heading', { name: roomName, exact: true })).toBeVisible();
  await expect(book.getByLabel('Room index')).toHaveValue('spec001:R04');
  await expect(book.locator('.atlas-stage img')).toHaveAttribute('src', /\/guides\/rooms\/R04\.webp$/);

  const sheet = book.getByRole('link', { name: 'Titan’s foldout field sheet (PDF)', exact: true });
  await expect(sheet).toHaveAttribute('target', '_blank');
  expect(await sheet.evaluate((a: HTMLAnchorElement) => a.href)).toBe(pdfURL);
  // PDF viewers and download handlers vary by browser. Witness the native
  // activation's HTTP result before validating the complete delivered file.
  const [sheetResponse] = await Promise.all([
    context.waitForEvent('response', { predicate: response => response.url() === pdfURL }),
    sheet.press('Enter'),
  ]);
  expect(sheetResponse.ok()).toBe(true);
  expect(sheetResponse.headers()['content-type']).toContain('application/pdf');
  const fullPDF = await context.request.get(pdfURL);
  expect(fullPDF.status()).toBe(200);
  const pdfBytes = await fullPDF.body();
  expect(pdfBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
  expect(pdfBytes.equals(await readFile('public/guides/titans-field-sheet.pdf'))).toBe(true);
  for (const child of context.pages()) if (child !== page && child !== book) await child.close();
  await book.close();
  await page.bringToFront();
  await expect(page).toHaveURL(gameURL);
  await expect(currentRoom).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(guidesButton).toBeFocused();

  await openFrame(page, 'Game');
  const menu = page.getByRole('dialog', { name: 'Game menu', exact: true });
  const roomLink = menu.getByRole('link', { name: 'Open this room in the field guide', exact: true });
  expect(await roomLink.evaluate((a: HTMLAnchorElement) => a.href)).toBe(roomURL);
  await expect(roomLink).toHaveAttribute('target', '_blank');
  const coverLink = menu.getByRole('link', { name: 'Field guide & maps', exact: true });
  const cover = await openResource(page, coverLink);
  await expect(cover).toHaveURL(new URL('manual/', baseURL).href);
  await expect(cover.getByRole('heading', { name: 'The Underworld', exact: true })).toBeVisible();
  const [download] = await Promise.all([
    cover.waitForEvent('download'),
    cover.getByRole('link', { name: 'Download .txt', exact: true }).press('Enter'),
  ]);
  expect(download.suggestedFilename()).toBe('network-quest-faq.txt');
  const savedPath = await download.path();
  if (!savedPath) throw new Error('The ASCII download did not finish.');
  expect((await readFile(savedPath)).equals(storedFAQ)).toBe(true);
  await cover.close();
  await page.bringToFront();
  await expect(coverLink).toBeFocused();
  const faqLink = menu.getByRole('link', { name: 'ASCII walkthrough (spoilers)', exact: true });
  const faq = await openResource(page, faqLink);
  await expect(faq).toHaveURL(faqURL);
  await expect(faq.locator('body')).toContainText('[W03] R03 / R04');
  await expect(faq.locator('body')).toContainText('END OF FILE');
  await faq.close();
  await page.bringToFront();
  await expect(faqLink).toBeFocused();
  await closeFrame(page);
  await expect(page).toHaveURL(gameURL);
  await expect(page.getByRole('heading', { name: roomName, exact: true })).toBeVisible();
  await clickButton(page, 'Notebook');
  await expect(personalNotes).toHaveValue(note);
  await openFrame(page, 'Game');
  await expect(menu.getByRole('link', { name: 'Open this room in the field guide' })).toHaveAttribute('href', /#atlas\/R04$/);
  await closeFrame(page);
  await expect(personalNotes).toBeVisible();
  await expect(personalNotes).toHaveValue(note);
  expect(saveWrites).toEqual([]);
});
