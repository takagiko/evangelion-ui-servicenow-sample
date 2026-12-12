import {createElement} from './react-runtime.generated.js';

// Evangelion UI Status Plate, expressed as React calls for the Lux JavaScript build.
// https://www.ff.bio/r/eva-status-plate.json (MIT, see LICENSE)
const DEFAULT_LABELS = {
  neutral: 'STANDBY',
  ok: 'NOMINAL',
  warn: 'WARNING',
  alert: 'ALERT'
};

export function EvaStatusPlate({
  tone = 'neutral',
  label,
  labelJp,
  live = true,
  className,
  ...rest
}) {
  const text = label === undefined ? DEFAULT_LABELS[tone] : label;
  return createElement(
    'div',
    {
      role: live ? 'status' : undefined,
      'aria-live': live ? 'polite' : undefined,
      ...rest,
      className: ['eu-sync-plate', 'eu-sync-part', className].filter(Boolean).join(' '),
      'data-tone': tone
    },
    text,
    text != null && labelJp != null ? ' ' : null,
    labelJp == null ? null : createElement('i', null, labelJp)
  );
}
