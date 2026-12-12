import {createElement} from './react-runtime.generated.js';

// Evangelion UI Countdown, expressed as React calls for the Lux JavaScript build.
// https://www.ff.bio/r/eva-countdown.json (MIT, see LICENSE)
const DIGIT_MAP = {
  0: 0b0111111,
  1: 0b0000110,
  2: 0b1011011,
  3: 0b1001111,
  4: 0b1100110,
  5: 0b1101101,
  6: 0b1111101,
  7: 0b0000111,
  8: 0b1111111,
  9: 0b1101111,
  '-': 0b1000000,
  ' ': 0b0000000
};

const SEG_POLYS = [
  '8,2 48,2 40,14 16,14',
  '51,5 54,10 54,46 47,49 41,42 42,16',
  '47,51 54,54 54,90 51,95 42,84 41,58',
  '16,86 40,86 48,98 8,98',
  '9,51 15,58 14,84 5,95 2,90 2,54',
  '5,5 14,16 15,42 9,49 2,46 2,10',
  '11,50 18,43 38,43 45,50 38,57 18,57'
];

function SevenSegChar({ch, x, scale = 1, yOff = 0}) {
  const transform = `translate(${x}, ${yOff}) scale(${scale})`;
  if (ch === ':') {
    return createElement(
      'g',
      {transform},
      createElement('circle', {cx: 9, cy: 31, r: 5.2, className: 'eu-7seg-on'}),
      createElement('circle', {cx: 9, cy: 69, r: 5.2, className: 'eu-7seg-on'})
    );
  }
  if (ch === '.') {
    return createElement(
      'g',
      {transform},
      createElement('circle', {cx: 8, cy: 91, r: 5.4, className: 'eu-7seg-on'})
    );
  }
  const mask = DIGIT_MAP[ch] ?? 0;
  return createElement(
    'g',
    {transform},
    SEG_POLYS.map((points, index) =>
      createElement('polygon', {
        key: index,
        points,
        className: (mask & (1 << index)) !== 0 ? 'eu-7seg-on' : 'eu-7seg-off'
      })
    )
  );
}

export function EvaCountdownDigits({mins, secs, centis, hours, className}) {
  const timePrefix = hours ? `${hours}:${mins.padStart(2, '0')}` : mins;
  const leading = [];
  let offset = 0;
  for (const ch of timePrefix.slice(0, -1)) {
    leading.push({ch, x: 6 + offset, scale: 1, yOff: 0});
    offset += ch === ':' ? 20 : 64;
  }

  const items = [
    {ch: timePrefix.at(-1) ?? '0', x: 6, scale: 1, yOff: 0},
    {ch: ':', x: 66, scale: 1, yOff: 0},
    {ch: secs[0] ?? '0', x: 86, scale: 1, yOff: 0},
    {ch: secs[1] ?? '0', x: 150, scale: 1, yOff: 0},
    {ch: ':', x: 212, scale: 0.78, yOff: 22},
    {ch: centis[0] ?? '0', x: 230, scale: 0.78, yOff: 22},
    {ch: centis[1] ?? '0', x: 280, scale: 0.78, yOff: 22}
  ];
  return createElement(
    'svg',
    {
      viewBox: `0 0 ${338 + offset} 104`,
      className,
      'data-bloom': true,
      'aria-label': `${timePrefix || '0'}:${secs}.${centis}`,
      role: 'img',
      preserveAspectRatio: 'xMidYMid meet'
    },
    createElement(
      'g',
      {transform: 'translate(8, 2) skewX(-5)'},
      leading.concat(items.map(item => ({...item, x: item.x + offset}))).map(
        (item, index) => createElement(SevenSegChar, {key: index, ...item})
      )
    )
  );
}
