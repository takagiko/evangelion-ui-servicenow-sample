import {css, html, nothing} from 'lit';
import {customElement} from 'lit/decorators.js';
import {EvaReactReadout} from './react-readout.js';

@customElement('x-example-luxhello-eva-stat-tile')
export default class EvaStatTileReadout extends EvaReactReadout {
  static reactExport = 'EvaStatTile';

  static properties = {
    label: {type: String},
    labelJp: {type: String, attribute: 'label-jp'},
    value: {type: String},
    unit: {type: String},
    caption: {type: String},
    tone: {type: String}
  };

  static styles = [
    EvaReactReadout.styles,
    css`
      :host {
        --stat-ink: var(--eva-ink, #f4e8dc);
        --stat-label: var(--eva-accent, #f5a257);
        --stat-muted: var(--eva-muted, #c6b5a9);
        --stat-ok: var(--eva-ok, #7de2b0);
        --stat-warn: var(--eva-warn, #ffbb73);
        --stat-alert: var(--eva-alert, #ff8473);
      }

      .eu-sync-ro {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        min-inline-size: 0;
        padding: 0.9rem 1rem;
      }

      .eu-sync-ro-k {
        color: var(--stat-label);
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .eu-sync-ro-k i,
      .eu-sync-ro-sub,
      .eu-sync-ro-v small {
        color: var(--stat-muted);
        font-size: 0.75rem;
        font-style: normal;
      }

      .eu-sync-ro-v {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.35rem;
        color: var(--stat-ink);
      }

      .eu-sync-ro-v b {
        font-family: ui-monospace, monospace;
        font-size: clamp(1.6rem, 4vw, 2.5rem);
        font-variant-numeric: tabular-nums;
        line-height: 1.12;
        overflow-wrap: anywhere;
      }

      .eu-sync-ro[data-tone="ok"] .eu-sync-ro-v {
        color: var(--stat-ok);
      }

      .eu-sync-ro[data-tone="warn"] .eu-sync-ro-v {
        color: var(--stat-warn);
      }

      .eu-sync-ro[data-tone="alert"] .eu-sync-ro-v {
        color: var(--stat-alert);
      }
    `
  ];

  constructor() {
    super();
    this.tone = 'default';
  }

  get reactProps() {
    const {label, labelJp, value, unit, caption, tone} = this;
    return {label, labelJp, value, unit, caption, tone};
  }

  renderFallback() {
    return html`
      <div class="eu-sync-ro eu-sync-part" data-tone=${this.tone}>
        ${this.label == null && this.labelJp == null
          ? nothing
          : html`<span class="eu-sync-ro-k">
              ${this.label}
              ${this.labelJp == null ? nothing : html`<i>${this.labelJp}</i>`}
            </span>`}
        ${this.value == null && this.unit == null
          ? nothing
          : html`<span class="eu-sync-ro-v">
              ${this.value == null ? nothing : html`<b>${this.value}</b>`}
              ${this.unit == null ? nothing : html`<small>${this.unit}</small>`}
            </span>`}
        ${this.caption == null
          ? nothing
          : html`<span class="eu-sync-ro-sub">${this.caption}</span>`}
      </div>
    `;
  }
}
