// Copyright 2026 John Capobianco. SPDX-License-Identifier: Apache-2.0
import { expect, test } from '@playwright/test';
import world from '../../content/spec001/world.json' with { type: 'json' };

test('the game opens its independent manual and downloadable ASCII edition beside the adventure', async ({ page, context, baseURL }) => {
  await page.goto('./');
  const manual = page.getByRole('link', { name: 'Field guide & maps' });
  const faq = page.getByRole('link', { name: 'ASCII walkthrough (spoilers)' });
  await expect(manual).toHaveAttribute('target', '_blank');
  await expect(faq).toHaveAttribute('target', '_blank');
  const [book] = await Promise.all([context.waitForEvent('page'), manual.click()]);
  await expect(book.getByRole('heading', { name: 'The Underworld' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'New Adventure', exact: true })).toBeVisible();
  const download = book.getByRole('link', { name: 'Download .txt' });
  const editionURL = new URL((await download.getAttribute('href'))!, book.url()).href;
  expect(editionURL).toBe((new URL((await faq.getAttribute('href'))!, baseURL)).href);
  const raw = await context.request.get(editionURL);
  expect(raw.headers()['content-type']).toContain('text/plain');
  const text = await raw.text();
  expect(text).toMatch(/^[\x20-\x7e\n]+$/);
  expect(Math.max(...text.split('\n').map(line => line.length))).toBeLessThanOrEqual(79);
  for (const room of world.rooms) expect(text).toContain(room.shortId);
  for (const person of world.characters) expect(text.toLowerCase()).toContain(person.name.toLowerCase());
  for (const tag of ['W01', 'W03', 'W05', 'W07', 'W09', 'W11', 'W12', 'RIP', 'SQ1', 'SQ2', 'SQ3', 'SQ4', 'MG1', 'MG2', 'MG3', 'WHO', 'PTY', 'NQ!']) {
    expect(text).toContain('\n[' + tag + ']');
  }
});

test('every room has a selectable plate, directions and passages without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type.startsWith('webgl') ? null : Reflect.apply(getContext, this, [type, ...args]);
    } as typeof getContext;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('manual/#atlas');
  const roomIndex = page.getByLabel('Room index');
  const landmarks = page.getByLabel('Locate on the room plate');
  const overview = page.getByRole('group', { name: 'Select a room on the route map' });
  for (const room of world.rooms) {
    const stop = overview.getByRole('button', { name: new RegExp('^' + room.shortId.slice(1) + ' ') });
    await expect(stop).toHaveAttribute('title', 'View ' + room.name);
    const thumbnail = stop.locator('img');
    await expect(thumbnail).toHaveAttribute('src', new RegExp('/guides/rooms/' + room.shortId + '-thumb\\.webp$'));
    expect(await thumbnail.evaluate(async (img: HTMLImageElement) => { await img.decode(); return img.naturalWidth; })).toBe(208);
    await stop.click();
    await expect(page).toHaveURL(new RegExp('#atlas/' + room.shortId + '$'));
    await expect(page.getByRole('heading', { name: room.name, exact: true })).toBeFocused();
    await expect(roomIndex).toHaveValue(room.id);
    await expect(landmarks.locator('option').first()).toBeAttached();
    const plate = page.locator('.atlas-stage img');
    await expect(plate).toHaveAttribute('src', new RegExp('/guides/rooms/' + room.shortId + '\\.webp$'));
    expect(await plate.evaluate(async img => {
      const image = img as HTMLImageElement;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    })).toEqual([1280, 720]);
    const fullSize = new URL((await plate.getAttribute('src'))!, page.url()).href;
    await expect(page.getByRole('link', { name: 'Full-size illustration' })).toHaveAttribute('href', fullSize);
  }
  const markers = page.getByRole('checkbox', { name: 'Show markers' });
  await markers.uncheck();
  await expect(page.locator('.atlas-pin:visible')).toHaveCount(0);
  await markers.check();
  await expect(page.locator('.atlas-pin').first()).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page).toHaveURL(/#fieldcraft$/);
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Atlas of the Underworld' })).toBeVisible();
  await expect(roomIndex).toHaveValue('spec001:R12');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('room bookmarks survive an adjoining passage, browser history and reading modes', async ({ page }) => {
  await page.goto('manual/#atlas/R04');
  const roomIndex = page.getByLabel('Room index');
  await expect(roomIndex).toHaveValue('spec001:R04');
  await expect(page.locator('.atlas-room-name')).toBeFocused();
  await page.getByText('Passages from this room', { exact: false }).click();
  await page.locator('.atlas-exits button').first().click();
  await expect(page).toHaveURL(/#atlas\/R03$/);
  await page.getByRole('button', { name: 'Continuous view' }).click();
  await page.goBack();
  await expect(roomIndex).toHaveValue('spec001:R04');
  await expect(page.locator('.atlas-room-name')).toBeFocused();
  await page.goForward();
  await expect(roomIndex).toHaveValue('spec001:R03');
  await page.reload();
  await expect(roomIndex).toHaveValue('spec001:R03');
  await page.goto('manual/#atlas/R99');
  await expect(page).toHaveURL(/#atlas$/);
  await expect(roomIndex).toHaveValue('spec001:R01');
});

test('readers can navigate by keyboard and read the full edition with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('manual/');
  await page.getByRole('link', { name: 'Begin reading' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'A letter from the lift' })).toBeFocused();
  await expect(page.locator('.turn-canvas')).toHaveCount(0);
  const contents = page.getByRole('button', { name: 'Contents', exact: true });
  await contents.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Contents' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(contents).toBeFocused();
  await page.getByRole('button', { name: 'Continuous view' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Edition & credits' })).toBeAttached();
  await expect(page.locator('.notes-register details')).toHaveCount(world.characters.length);
  await page.getByRole('heading', { name: 'Words on the workbench' }).evaluate(heading => heading.scrollIntoView());
  await expect(page).toHaveURL(/#glossary$/);
  await page.getByRole('button', { name: 'Continuous view' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Words on the workbench' })).toBeFocused();
});

test('the inspection bench opens each workshop model on demand and turns it with the keyboard', async ({ page }) => {
  test.setTimeout(60_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const models: string[] = [];
  page.on('request', request => { if (request.url().endsWith('.glb')) models.push(request.url()); });
  await page.goto('manual/#bench');
  const canRender = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  });
  expect(models).toHaveLength(0);
  for (const code of ['PR021', 'PR043', 'PR061']) {
    const specimen = page.locator('[data-specimen="' + code + '"]');
    const still = specimen.locator('img');
    expect(await still.evaluate(async (img: HTMLImageElement) => { await img.decode(); return img.naturalWidth; })).toBe(960);
    await specimen.getByRole('button', { name: 'Inspect in 3D' }).press('Enter');
    if (canRender) {
      const canvas = specimen.locator('canvas');
      await expect(canvas).toBeVisible();
      await expect(page.locator('canvas')).toHaveCount(1);
      // Read the instrument itself immediately after the button draws. Screen
      // captures can also include a sticky toolbar when keyboard focus scrolls.
      await canvas.evaluate(node => {
        const model = node as HTMLCanvasElement;
        const sample = document.createElement('canvas');
        sample.width = 64;
        sample.height = 40;
        const ctx = sample.getContext('2d')!;
        model.closest('article')!.addEventListener('click', () => {
          ctx.clearRect(0, 0, sample.width, sample.height);
          ctx.drawImage(model, 0, 0, sample.width, sample.height);
          model.dataset['sample'] = sample.toDataURL();
        });
      });
      await specimen.getByRole('button', { name: 'Reset view' }).press('Enter');
      const before = await canvas.getAttribute('data-sample');
      expect(before).toBeTruthy();
      await specimen.getByRole('button', { name: 'Turn right' }).press('Enter');
      expect(await canvas.getAttribute('data-sample') === before).toBe(false);
      await specimen.getByRole('button', { name: 'Reset view' }).press('Enter');
      expect(await canvas.getAttribute('data-sample') === before).toBe(true);
    } else {
      await expect(specimen.getByRole('status')).toContainText('3D view is unavailable');
      await expect(still).toBeVisible();
    }
    await specimen.locator('summary').press('Enter');
    await expect(specimen.locator('details')).toHaveAttribute('open', '');
  }
  expect(new Set(models).size).toBe(3);
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('.bench-stage canvas')).toHaveCount(0);
});

test('the inspection bench keeps its illustrated lesson when WebGL is unavailable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type.startsWith('webgl') ? null : Reflect.apply(getContext, this, [type, ...args]);
    } as typeof getContext;
  });
  await page.goto('manual/#bench');
  const copper = page.getByRole('article', { name: 'Twisted-pair cutaway' });
  await copper.getByRole('button', { name: 'Inspect in 3D' }).click();
  await expect(copper.getByRole('status')).toContainText('3D view is unavailable');
  await expect(copper.getByRole('img')).toBeVisible();
  await copper.locator('summary').press('Enter');
  await expect(copper.locator('details p')).toContainText('continuity');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
