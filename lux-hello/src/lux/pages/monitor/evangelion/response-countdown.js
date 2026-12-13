import {css, html, nothing} from 'lit';
import {customElement} from 'lit/decorators.js';
import {i18n} from '@servicenow/aiux/aiux-services';
import {EvaReactReadout} from './react-readout.js';
import {normalizeDuration, splitCentiseconds} from './countdown-time.js';

@customElement('x-example-luxhello-eva-response-countdown')
export default class EvaResponseCountdown extends EvaReactReadout {
  static reactExport = 'EvaResponseCountdown';

  static properties = {
    initialSeconds: {type: Number, attribute: 'initial-seconds'},
    remainingCentiseconds: {type: Number, attribute: 'remaining-centiseconds'}
  };

  static styles = [EvaReactReadout.styles, css`
    :host {
      --cd-col: #ff2218;
      --cd-off: #240e10;
      --cd-beam: linear-gradient(90deg, #ff281e, #e81912);
      --eu-accent: #ffad69;
      --eu-accent-ink: #24130f;
      --eu-ink: #faede2;
      --eu-bg: #13090a;
      --eu-surface: #231416;
      --eu-border: #936366;
    }

    .eu-countdown-chassis {
      border: 2px solid var(--cd-col);
      background: var(--eu-bg);
      color: var(--eu-ink);
    }

    .eu-cd-beam-top {
      block-size: 0.4rem;
      background: var(--cd-beam);
    }

    .eu-cd-face,
    .eu-cd-controls {
      padding: 0.85rem;
    }

    .eu-cd-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.35rem 0.65rem;
      margin-block-end: 0.75rem;
    }

    .eu-cd-caption {
      overflow-wrap: anywhere;
      font-weight: 700;
    }

    .eu-cd-state {
      border: 1px solid currentColor;
      padding: 0.15rem 0.4rem;
      color: var(--eu-accent);
      font: 700 0.75rem/1.3 ui-monospace, monospace;
      text-transform: uppercase;
    }

    .eu-cd-state[data-phase='expired'] {
      background: var(--eu-accent);
      color: var(--eu-accent-ink);
    }

    .eu-cd-internal {
      display: inline-flex;
      max-inline-size: 100%;
      border: 1px solid currentColor;
      color: var(--cd-col);
    }

    .eu-cd-internal::after {
      inline-size: 2.9rem;
      content: '';
      background: repeating-linear-gradient(135deg, currentColor 0 8px, transparent 8px 15px);
    }

    .eu-cd-internal-label {
      display: grid;
      gap: 0.18rem;
      padding: 0.35rem 0.6rem;
    }

    .eu-cd-internal-title {
      font: 900 1.25rem/1 system-ui, sans-serif;
    }

    .eu-cd-internal-subtitle {
      font: 700 0.65rem/1 ui-monospace, monospace;
      letter-spacing: 0.12em;
    }

    @media (forced-colors: active) {
      .eu-cd-internal {
        background: Canvas;
        color: CanvasText;
      }
    }

    .eu-cd-svg {
      display: block;
      inline-size: min(100%, 24rem);
      block-size: auto;
      margin-inline: auto;
    }

    .eu-7seg-on { fill: var(--cd-col); }
    .eu-7seg-off { fill: var(--cd-off); }

    .eu-cd-fallback {
      color: var(--eu-accent);
      font: 700 2rem/1.3 ui-monospace, monospace;
    }

    .eu-cd-controls {
      display: grid;
      gap: 0.75rem;
      border-block-start: 1px solid var(--eu-border);
    }

    .eu-cd-fields,
    .eu-cd-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .eu-cd-label {
      display: grid;
      flex: 1 1 4.25rem;
      gap: 0.2rem;
      min-inline-size: 0;
      font-size: 0.8rem;
    }

    .eu-cd-caption-field {
      flex: 3 1 10rem;
    }

    .eu-input,
    .eu-btn {
      box-sizing: border-box;
      min-block-size: 2.35rem;
      border: 1px solid var(--eu-border);
      background: var(--eu-surface);
      color: var(--eu-ink);
      font: 600 0.875rem/1.2 ui-monospace, monospace;
    }

    .eu-input {
      inline-size: 100%;
      padding: 0.4rem 0.5rem;
    }

    .eu-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.4rem 0.85rem;
      text-transform: uppercase;
      cursor: pointer;
    }

    .eu-btn[data-variant='primary'] {
      border-color: var(--eu-accent);
      background: var(--eu-accent);
      color: var(--eu-accent-ink);
    }

    .eu-input:disabled,
    .eu-btn:disabled {
      opacity: 0.58;
      cursor: default;
    }

    .eu-input:focus-visible,
    .eu-btn:focus-visible {
      outline: 2px solid var(--eu-accent);
      outline-offset: 2px;
    }
  `];

  constructor() {
    super();
    this.initialSeconds = 300;
  }

  get reactProps() {
    if (this.remainingCentiseconds != null) {
      return {
        remainingCentiseconds: this.remainingCentiseconds,
        labels: {
          defaultCaption: i18n.getMessage('SLA到達まで'),
          internal: i18n.getMessage('内部')
        },
        describeTime: (hours, minutes, seconds, centiseconds) => {
          const secondsText = `${seconds}.${String(centiseconds).padStart(2, '0')}`;
          return hours
            ? i18n.getMessage('残り {0} 時間 {1} 分 {2} 秒', [hours, minutes, secondsText])
            : i18n.getMessage('残り {0} 分 {1} 秒', [minutes, secondsText]);
        }
      };
    }

    return {
      initialSeconds: normalizeDuration(this.initialSeconds),
      labels: {
        defaultCaption: i18n.getMessage('Time remaining'),
        caption: i18n.getMessage('表示ラベル'),
        hours: i18n.getMessage('時'),
        minutes: i18n.getMessage('分'),
        seconds: i18n.getMessage('秒'),
        start: i18n.getMessage('開始'),
        pause: i18n.getMessage('一時停止'),
        resume: i18n.getMessage('再開'),
        reset: i18n.getMessage('リセット'),
        idle: i18n.getMessage('待機'),
        running: i18n.getMessage('稼働'),
        paused: i18n.getMessage('停止'),
        expired: i18n.getMessage('限界')
      },
      describeTime: (hours, minutes, seconds) =>
        i18n.getMessage('残り {0} 時間 {1} 分 {2} 秒', [hours, minutes, seconds])
    };
  }

  renderFallback() {
    const {initialSeconds, remainingCentiseconds, labels, describeTime} = this.reactProps;
    const displayOnly = remainingCentiseconds != null;
    const {hours, minutes, seconds, centiseconds} = splitCentiseconds(
      remainingCentiseconds ?? initialSeconds * 100
    );
    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(seconds).padStart(2, '0');
    const prefix = hours ? `${hours}:${paddedMinutes}` : String(minutes);
    const value = displayOnly
      ? `${prefix}:${paddedSeconds}:${String(centiseconds).padStart(2, '0')}`
      : `${String(hours).padStart(2, '0')}:${paddedMinutes}:${paddedSeconds}`;
    return html`
      <div class="eu-countdown-chassis">
        <div class="eu-cd-beam-top" aria-hidden="true"></div>
        <div class="eu-cd-face">
          <div class="eu-cd-head">
            <span class="eu-cd-caption">${labels.defaultCaption}</span>
            ${displayOnly ? html`
              <span class="eu-cd-internal">
                <span class="eu-cd-internal-label">
                  <span class="eu-cd-internal-title">${labels.internal}</span>
                  <span class="eu-cd-internal-subtitle" lang="en" aria-hidden="true" data-i18n-skip>INTERNAL</span>
                </span>
              </span>
            ` : nothing}
          </div>
          <div class="eu-cd-fallback" role="timer" aria-label=${describeTime(hours, minutes, seconds, centiseconds)}>
            ${value}
          </div>
        </div>
      </div>
    `;
  }
}
