import {randomUUID} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';

const companyCode = process.argv[2];
if (!companyCode || !/^[a-z0-9]{1,7}$/.test(companyCode) || companyCode === 'example') {
  throw new Error('Usage: node scripts/configure-scope.mjs <ServiceNow company code>');
}

const root = new URL('../', import.meta.url);
const monitor = 'lux-hello/src/lux/pages/monitor';
const files = [
  'lux-hello/now.config.json',
  'lux-hello/aiux.json',
  `${monitor}/page.js`,
  `${monitor}/evangelion/countdown-readout.js`,
  `${monitor}/evangelion/response-countdown.js`,
  `${monitor}/evangelion/stat-tile.js`,
  `${monitor}/evangelion/status-plate.js`,
  'eva-direct-ui/now.config.json',
  'eva-direct-ui/src/fluent/monitor.now.ts'
];

const sources = await Promise.all(files.map(async file => ({
  file,
  text: await readFile(new URL(file, root), 'utf8')
})));
if (sources.some(({text}) => !/x_example_|x-example-/.test(text))) {
  throw new Error('The repository scopes are already configured. Start from a fresh clone to target a different company code.');
}

for (const {file, text} of sources) {
  let configured = text
    .replaceAll('x_example_luxhello', `x_${companyCode}_evalux`)
    .replaceAll('x-example-luxhello', `x-${companyCode}-evalux`)
    .replaceAll('x_example_eva_ui', `x_${companyCode}_evamon`);

  if (file.endsWith('now.config.json')) {
    const config = JSON.parse(configured);
    config.scopeId = randomUUID().replaceAll('-', '');
    configured = JSON.stringify(config, null, 2) + '\n';
  }

  await writeFile(new URL(file, root), configured);
}

console.log(`Direct UI Page endpoint: /x_${companyCode}_evamon_monitor.do`);
