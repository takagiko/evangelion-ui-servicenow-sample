import {css, html, isServer} from 'lit';
import {customElement, state} from 'lit/decorators.js';
import {AIUXElement} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import './evangelion/index.js';
import {DEMO_SCENARIOS} from './scenarios.js';

@customElement('x-example-luxhello-monitor-page')
export default class MonitorPage extends AIUXElement {
  @state() _scenario = 'normal';

  static styles = css`
    :host {
      display: block;
      min-block-size: 100%;
      --monitor-bg: #101713;
      --monitor-glow: #24352b;
      --monitor-panel: #19231d;
      --monitor-dark: #141d17;
      --monitor-line: #3a4d40;
      --monitor-ink: #f1f7ef;
      --monitor-muted: #bfd0c3;
      --monitor-accent: #f6aa6b;
      --monitor-focus: #b8f1cb;
      --monitor-selected: #36563e;
      --eva-ink: var(--monitor-ink);
      --eva-muted: var(--monitor-muted);
      --eva-accent: var(--monitor-accent);
    }

    .monitor {
      min-block-size: 100%;
      padding: clamp(1rem, 3.5vw, 2.75rem);
      background: radial-gradient(ellipse at top right, var(--monitor-glow), transparent 65%),
        var(--monitor-bg);
      color: var(--monitor-ink);
    }

    .board {
      display: grid;
      gap: 1.35rem;
      max-inline-size: 72rem;
      margin-inline: auto;
    }

    .header {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      justify-content: space-between;
      gap: 1rem;
      padding-block-end: 1rem;
      border-block-end: 1px solid var(--monitor-line);
    }

    .data-source {
      margin: 0 0 0.35rem;
      color: var(--monitor-accent);
      font: 700 0.75rem/1.4 ui-monospace, monospace;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font-size: clamp(1.9rem, 5vw, 3rem);
      font-weight: 680;
      line-height: 1.08;
      letter-spacing: -0.035em;
    }

    .scenario {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      padding: 0.25rem;
      border: 1px solid var(--monitor-line);
      border-radius: 0.45rem;
      background: var(--monitor-dark);
    }

    .scenario button {
      min-block-size: 2.45rem;
      padding: 0.35rem 0.7rem;
      border: 1px solid transparent;
      border-radius: 0.25rem;
      color: var(--monitor-muted);
      font-weight: 650;
      cursor: pointer;
    }

    .scenario button:hover,
    .scenario button[aria-pressed="true"] {
      border-color: var(--monitor-line);
      background: var(--monitor-selected);
      color: var(--monitor-ink);
    }

    .scenario button:focus-visible {
      outline: 2px solid var(--monitor-focus);
      outline-offset: 2px;
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.7rem;
    }

    .metric,
    .panel {
      min-inline-size: 0;
      border: 1px solid var(--monitor-line);
      border-radius: 0.45rem;
      background: var(--monitor-panel);
    }

    .metric {
      border-block-start: 2px solid var(--monitor-accent);
    }

    .detail {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(17rem, 1fr);
      align-items: start;
      gap: 0.85rem;
    }

    .panel {
      padding: 1rem;
    }

    h2 {
      margin: 0 0 0.8rem;
      color: var(--monitor-ink);
      font-size: 1.05rem;
      font-weight: 690;
    }

    .service-list {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .service-list li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 0.75rem;
      padding-block: 0.8rem;
      border-block-start: 1px solid var(--monitor-line);
      font-weight: 600;
    }

    @media (max-width: 58rem) {
      .detail {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (max-width: 40rem) {
      .metrics {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  firstUpdated() {
    if (!isServer) document.title = i18n.getMessage('Operations monitor');
  }

  render() {
    const impaired = this._scenario === 'degraded';
    const scenario = DEMO_SCENARIOS[this._scenario];
    const tone = impaired ? 'warn' : 'default';
    const number = new Intl.NumberFormat(this.getLocale?.() || 'en');

    return html`
      <div class="monitor">
        <div class="board">
          <header class="header">
            <div>
              <p class="data-source">${i18n.getMessage('Simulated telemetry')}</p>
              <h1>${i18n.getMessage('Operations monitor')}</h1>
            </div>
            <div
              class="scenario"
              role="group"
              aria-label=${i18n.getMessage('Simulation scenario')}
            >
              <button
                type="button"
                aria-pressed=${String(!impaired)}
                @click=${() => {
                  this._scenario = 'normal';
                }}
              >
                ${i18n.getMessage('Normal')}
              </button>
              <button
                type="button"
                aria-pressed=${String(impaired)}
                @click=${() => {
                  this._scenario = 'degraded';
                }}
              >
                ${i18n.getMessage('Degraded')}
              </button>
            </div>
          </header>
          <p class="sr-only" role="status">
            ${impaired
              ? i18n.getMessage('Degraded telemetry loaded')
              : i18n.getMessage('Normal telemetry loaded')}
          </p>

          <section class="metrics" aria-label=${i18n.getMessage('Key metrics')}>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage('Active incidents')}
              .value=${number.format(scenario.activeIncidents)}
              .caption=${i18n.getMessage('Target: 5 or fewer')}
              .tone=${tone}
            ></x-example-luxhello-eva-stat-tile>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage('API latency')}
              .value=${number.format(scenario.apiLatency)}
              .unit=${i18n.getMessage('ms')}
              .caption=${i18n.getMessage('p95 over 5 minutes')}
              .tone=${impaired ? 'alert' : 'ok'}
            ></x-example-luxhello-eva-stat-tile>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage('Queued jobs')}
              .value=${number.format(scenario.queuedJobs)}
              .caption=${i18n.getMessage('Awaiting a worker')}
              .tone=${tone}
            ></x-example-luxhello-eva-stat-tile>
          </section>

          <div class="detail">
            <section class="panel" aria-labelledby="response-heading">
              <h2 id="response-heading">${i18n.getMessage('Response window')}</h2>
              <x-example-luxhello-eva-response-countdown
                initial-seconds="300"
              ></x-example-luxhello-eva-response-countdown>
            </section>
            <section class="panel" aria-labelledby="services-heading">
              <h2 id="services-heading">${i18n.getMessage('Service status')}</h2>
              <ul class="service-list">
                <li>
                  <span>${i18n.getMessage('API gateway')}</span>
                  <x-example-luxhello-eva-status-plate
                    .tone=${scenario.gatewayTone}
                    .live=${false}
                  ></x-example-luxhello-eva-status-plate>
                </li>
                <li>
                  <span>${i18n.getMessage('Work queue')}</span>
                  <x-example-luxhello-eva-status-plate
                    .tone=${scenario.queueTone}
                    .live=${false}
                  ></x-example-luxhello-eva-status-plate>
                </li>
                <li>
                  <span>${i18n.getMessage('Data store')}</span>
                  <x-example-luxhello-eva-status-plate
                    tone="ok"
                    .live=${false}
                  ></x-example-luxhello-eva-status-plate>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    `;
  }
}
