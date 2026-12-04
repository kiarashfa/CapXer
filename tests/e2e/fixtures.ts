import type { Page } from '@playwright/test';
import { expect, test as standard } from './standards/fixtures.ts';

// The shared fixtures (standards/fixtures.ts) stub every third-party request and record the
// analytics ones in `gaRequests`; this file adds CapXer's own page helpers.
export { expect };

// Installed Chrome has the Web Share API, so on the phone layout the app shares a photo instead of
// downloading it (bundled Chromium had none). The tests check the download, so take sharing away.
export const test = standard.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      const nav = Navigator.prototype as { share?: unknown; canShare?: unknown };
      delete nav.share;
      delete nav.canShare;
    });
    await use(page);
  },
});

const DESKTOP_MIN = 1024;
const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= DESKTOP_MIN;

/** Opens the desktop dock from the keyboard (a mouse click first hovers the handle, which already opens it). */
export async function openDock(page: Page) {
  const bar = page.locator('.site-bar');
  if ((await bar.getAttribute('data-dock')) === 'open') return;
  await page.getByRole('button', { name: 'Show page tools' }).focus();
  await page.keyboard.press('Enter');
  await expect(bar).toHaveAttribute('data-dock', 'open');
}

/** Switches between the drawn scene and the live camera: the bar toggle on phone/tablet, the Live tool on desktop. */
export async function setSource(page: Page, source: 'scene' | 'live') {
  if (!isDesktop(page)) {
    await page
      .getByRole('button', { name: source === 'live' ? 'Live' : 'Scene', exact: true })
      .first()
      .click();
    return;
  }
  await openDock(page);
  const pane = page.getByTestId('pane-live');
  if (!(await pane.isVisible()))
    await page.locator('#dock-tools').getByRole('button', { name: 'Live', exact: true }).click();
  await pane.getByTestId(`pane-source-${source}`).click();
}
