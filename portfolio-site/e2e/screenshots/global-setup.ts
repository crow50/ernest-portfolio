// Empties this run's folder and writes manifest.json, so nothing stale is ever read as current.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { SHOTS } from './shots';

export const LABEL = process.env.SHOTS_LABEL ?? 'latest';
// The repository root, one level above the npm project.
export const DIR = `../screenshots/${LABEL}`;
export const NOW = '2026-06-15T14:00:00.000Z';

export default function globalSetup() {
  rmSync(DIR, { recursive: true, force: true });
  mkdirSync(DIR, { recursive: true });
  writeFileSync(
    `${DIR}/manifest.json`,
    JSON.stringify(
      {
        app: 'ernestbaker.me portfolio',
        label: LABEL,
        clock: NOW,
        viewports: { phone: '390x844 at 2x, touch', desktop: '1280x800 at 1x' },
        shots: SHOTS.map(({ id, what, path }, i) => ({ file: `${String(i + 1).padStart(2, '0')}-${id}.png`, what, path })),
      },
      null,
      2,
    ) + '\n',
  );
}
