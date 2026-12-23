import { test, expect } from '@playwright/test';
import { DIR, NOW } from './global-setup';
import { SHOTS, prepare } from './shots';

test('every shot', async ({ page }, info) => {
  await page.clock.setFixedTime(new Date(NOW));
  // Nothing outside the preview, so a slow or changed third party cannot change a picture.
  await page.route(url => url.origin !== new URL(info.project.use.baseURL!).origin, route => route.abort());

  for (const [i, shot] of SHOTS.entries()) {
    await prepare(page, shot);
    await expect(page.getByText(shot.ready).first(), shot.id).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `${DIR}/${info.project.name}/${String(i + 1).padStart(2, '0')}-${shot.id}.png`,
      fullPage: shot.fullPage ?? true,
      animations: 'disabled',
      caret: 'hide',
    });
  }
});
