/**
 * A semantic-release plugin that writes the next version into package.json.
 *
 * It stands in for @semantic-release/npm, which only ever did this here
 * (nothing is published to npm) and does it by running `npm version` — which
 * npm now refuses to run, since `devEngines.packageManager` names pnpm.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function prepare(_pluginConfig, { cwd, nextRelease, logger }) {
  const file = join(cwd, 'package.json');
  const pkg = JSON.parse(await readFile(file, 'utf8'));
  pkg.version = nextRelease.version;
  await writeFile(file, `${JSON.stringify(pkg, null, 2)}\n`);
  logger.log('Wrote version %s to package.json', nextRelease.version);
}
