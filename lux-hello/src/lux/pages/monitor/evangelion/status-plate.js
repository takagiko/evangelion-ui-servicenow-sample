import {css, html, nothing} from 'lit';
import {customElement} from 'lit/decorators.js';
import {i18n} from '@servicenow/aiux/aiux-services';
import {EvaReactReadout} from './react-readout.js';

@customElement('x-example-luxhello-eva-status-plate')
export default class EvaStatusPlateReadout extends EvaReactReadout {
  static reactExport = 'EvaStatusPlate';

  static properties = {
    tone: {type: String},
    label: {type: String},
    labelJp: {type: String, attribute: 'label-jp'},
    live: {type: Boolean}
  };

  static styles = [
    EvaReactReadout.styles,
    css`
      :host {
        --plate-muted: var(--eva-muted, #c6b5a9);
        --plate-ok: var(--eva-ok, #7de2b0);
        --plate-warn: var(--eva-warn, #ffbb73);
        --plate-alert: var(--eva-alert, #ff8473);
        --plate-alert-ink: var(--eva-alert-ink, #33120e);
        display: inline-block;
        max-inline-size: 100%;
      }

      .eu-sync-plate {
        box-sizing: border-box;
        display: inline-block;
        max-inline-size: 100%;
        padding: 0.35rem 0.55rem;
        border: 1px solid currentColor;
        color: var(--plate-muted);
        font: 700 0.72rem/1.2 ui-monospace, monospace;
        letter-spacing: 0.06em;
        overflow-wrap: anywhere;
        text-transform: uppercase;
      }

      .eu-sync-plate i {
        margin-inline-start: 0.3em;
        font-style: normal;
      }

      .eu-sync-plate[data-tone="ok"] {
        color: var(--plate-ok);
      }

      .eu-sync-plate[data-tone="warn"] {
        color: var(--plate-warn);
      }

      .eu-sync-plate[data-tone="alert"] {
        border-color: var(--plate-alert);
        background: var(--plate-alert);
        color: var(--plate-alert-ink);
      }
    `
  ];

  constructor() {
    super();
    this.tone = 'neutral';
    this.live = true;
  }

  get reactProps() {
    return {
      tone: this.tone,
      label: this.label === undefined ? this._defaultLabel() : this.label,
      labelJp: this.labelJp,
      live: this.live
    };
  }

  _defaultLabel() {
    switch (this.tone) {
      case 'ok':
        return i18n.getMessage('Nominal');
      case 'warn':
        return i18n.getMessage('Warning');
      case 'alert':
        return i18n.getMessage('Alert');
      default:
        return i18n.getMessage('Standby');
    }
  }

  renderFallback() {
    return html`
      <div
        class="eu-sync-plate eu-sync-part"
        data-tone=${this.tone}
        role=${this.live ? 'status' : nothing}
        aria-live=${this.live ? 'polite' : nothing}
      >
        ${this.reactProps.label}
        ${this.labelJp == null ? nothing : html`<i>${this.labelJp}</i>`}
      </div>
    `;
  }
}
