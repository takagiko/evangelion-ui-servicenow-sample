import {createElement} from './react-runtime.generated.js';

// Evangelion UI Stat Tile, expressed as React calls for the Lux JavaScript build.
// https://www.ff.bio/r/eva-stat-tile.json (MIT, see LICENSE)
export function EvaStatTile({
  label,
  labelJp,
  value,
  unit,
  caption,
  tone = 'default',
  className,
  ...rest
}) {
  return createElement(
    'div',
    {
      ...rest,
      className: ['eu-sync-ro', 'eu-sync-part', className].filter(Boolean).join(' '),
      'data-tone': tone
    },
    label != null || labelJp != null
      ? createElement(
          'span',
          {className: 'eu-sync-ro-k'},
          label,
          label != null && labelJp != null ? ' ' : null,
          labelJp == null ? null : createElement('i', null, labelJp)
        )
      : null,
    value != null || unit != null
      ? createElement(
          'span',
          {className: 'eu-sync-ro-v', 'data-bloom': 'text'},
          value == null ? null : createElement('b', null, value),
          unit == null ? null : createElement('small', null, unit)
        )
      : null,
    caption == null
      ? null
      : createElement('span', {className: 'eu-sync-ro-sub'}, caption)
  );
}
