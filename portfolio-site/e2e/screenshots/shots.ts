// The fixed list of pages and states, in file order: NN-<id>.png, NN being the position here.
// The site is static and has no data to fix; what moves is the clock, animation and web fonts.
import type { Page } from '@playwright/test';

export interface Shot {
  id: string;
  /** Said in the manifest, so a reviewer knows what it is looking at. */
  what: string;
  path: string;
  /** Text that must be on screen before the picture is taken, so a blank page is never saved. */
  ready: string | RegExp;
  /** false is the first screen only, as a visitor sees it before scrolling. Default true. */
  fullPage?: boolean;
  media?: 'print';
}

export const SHOTS: Shot[] = [
  { id: 'home-top', what: 'Home page, first screen only (above the fold).', path: '/', ready: 'Ernest', fullPage: false },
  { id: 'home', what: 'Home page, the whole length.', path: '/', ready: 'Ernest' },
  { id: 'home-print', what: 'Home page with print styles: what the resume looks like on paper.', path: '/', ready: 'Ernest', media: 'print' },
  { id: '404', what: 'The not-found page.', path: '/no-such-page', ready: /404|not found/i },
];

export const prepare = async (page: Page, shot: Shot) => {
  await page.emulateMedia({ media: shot.media ?? 'screen' });
  await page.goto(shot.path);
};
