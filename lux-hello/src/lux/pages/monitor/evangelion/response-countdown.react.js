import {
  Button,
  Input,
  createElement,
  useEffect,
  useRef,
  useState
} from './react-runtime.generated.js';
import {TIME_LIMITS, splitCentiseconds, splitSeconds} from './countdown-time.js';
import {EvaCountdownDigits} from './seven-seg.js';

const TICK_MS = 40;

export function EvaResponseCountdown({initialSeconds, remainingCentiseconds, labels, describeTime}) {
  if (remainingCentiseconds == null) {
    return createElement(InteractiveCountdown, {initialSeconds, labels, describeTime});
  }

  return createElement(CountdownFrame, {
    caption: labels.defaultCaption,
    remainingCentiseconds,
    describeTime,
    indicator: createElement(
      'span',
      {className: 'eu-cd-internal'},
      createElement(
        'span',
        {className: 'eu-cd-internal-label'},
        createElement('span', {className: 'eu-cd-internal-title'}, labels.internal),
        createElement('span', {className: 'eu-cd-internal-subtitle', 'aria-hidden': true}, 'INTERNAL')
      )
    )
  });
}

function CountdownFrame({caption, indicator, remainingCentiseconds, describeTime, children}) {
  const {hours, minutes, seconds, centiseconds} = splitCentiseconds(remainingCentiseconds);

  return createElement(
    'div',
    {className: 'eu-countdown-chassis', 'data-power': 'internal'},
    createElement('div', {className: 'eu-cd-beam-top', 'aria-hidden': true}),
    createElement(
      'div',
      {className: 'eu-cd-face'},
      createElement(
        'div',
        {className: 'eu-cd-head'},
        createElement('span', {className: 'eu-cd-caption'}, caption),
        indicator
      ),
      createElement(
        'div',
        {role: 'timer', 'aria-label': describeTime(hours, minutes, seconds, centiseconds)},
        createElement(
          'div',
          {'aria-hidden': true},
          createElement(EvaCountdownDigits, {
            hours: hours ? String(hours) : undefined,
            mins: String(minutes),
            secs: String(seconds).padStart(2, '0'),
            centis: String(centiseconds).padStart(2, '0'),
            className: 'eu-cd-svg'
          })
        )
      )
    ),
    children
  );
}

function InteractiveCountdown({initialSeconds, labels, describeTime}) {
  const [caption, setCaption] = useState(labels.defaultCaption);
  const [duration, setDuration] = useState(() => {
    const {hours, minutes, seconds} = splitSeconds(initialSeconds);
    return {hours: String(hours), minutes: String(minutes), seconds: String(seconds)};
  });
  const [phase, setPhase] = useState('idle');
  const [remainingMs, setRemainingMs] = useState(0);
  const deadline = useRef(0);

  const running = phase === 'running';
  const paused = phase === 'paused';
  const counting = running || paused;
  const enteredMs =
    (Number(duration.hours) * 3600 +
      Number(duration.minutes) * 60 +
      Number(duration.seconds)) * 1000;
  const remainingCentiseconds = Math.ceil((phase === 'idle' ? enteredMs : remainingMs) / 10);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      const remaining = Math.max(0, deadline.current - performance.now());
      setRemainingMs(remaining);
      if (remaining === 0) setPhase('expired');
    }, TICK_MS);
    return () => clearInterval(interval);
  }, [running]);

  function changeDuration(field, value) {
    const parsed = Number.parseInt(value, 10);
    const clamped = value === ''
      ? ''
      : String(Math.min(TIME_LIMITS[field], Math.max(0, parsed || 0)));
    setDuration(current => ({...current, [field]: clamped}));
    if (phase === 'expired') setPhase('idle');
  }

  function startOrPause() {
    const now = performance.now();
    if (running) {
      const remaining = Math.max(0, deadline.current - now);
      setRemainingMs(remaining);
      setPhase(remaining ? 'paused' : 'expired');
      return;
    }

    const amount = paused ? remainingMs : enteredMs;
    if (amount <= 0) return;
    deadline.current = now + amount;
    setRemainingMs(amount);
    setPhase('running');
  }

  function reset() {
    deadline.current = 0;
    setRemainingMs(0);
    setPhase('idle');
  }

  return createElement(
    CountdownFrame,
    {
      caption: caption || labels.defaultCaption,
      remainingCentiseconds,
      describeTime,
      indicator: createElement(
        'span',
        {className: 'eu-cd-state', role: 'status', 'data-phase': phase},
        labels[phase]
      )
    },
    createElement(
      'div',
      {className: 'eu-cd-controls'},
      createElement(
        'div',
        {className: 'eu-cd-fields'},
        createElement(
          'label',
          {className: 'eu-cd-label eu-cd-caption-field'},
          labels.caption,
          createElement(Input, {
            className: 'eu-input',
            type: 'text',
            value: caption,
            maxLength: 40,
            placeholder: labels.defaultCaption,
            onValueChange: setCaption
          })
        ),
        Object.entries(TIME_LIMITS).map(([field, max]) =>
          createElement(
            'label',
            {className: 'eu-cd-label', key: field},
            labels[field],
            createElement(Input, {
              className: 'eu-input',
              type: 'number',
              inputMode: 'numeric',
              min: 0,
              max,
              step: 1,
              value: duration[field],
              disabled: counting,
              onValueChange: value => changeDuration(field, value)
            })
          )
        )
      ),
      createElement(
        'div',
        {className: 'eu-cd-actions'},
        createElement(
          Button,
          {
            className: 'eu-btn',
            'data-variant': 'primary',
            type: 'button',
            disabled: !counting && enteredMs === 0,
            onClick: startOrPause
          },
          running ? labels.pause : paused ? labels.resume : labels.start
        ),
        createElement(
          Button,
          {
            className: 'eu-btn',
            type: 'button',
            disabled: phase === 'idle',
            onClick: reset
          },
          labels.reset
        )
      )
    )
  );
}
