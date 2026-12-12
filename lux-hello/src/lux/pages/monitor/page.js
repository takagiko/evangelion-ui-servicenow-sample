import {css, html, isServer} from 'lit';
import {customElement} from 'lit/decorators.js';
import {AIUXElement} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import './evangelion/index.js';
import {HELPDESK_DEMO, SERVICE_STATUS_TONES} from './demo-data.js';

@customElement('x-example-luxhello-monitor-page')
export default class MonitorPage extends AIUXElement {
  static styles = css`
    :host {
      display: block;
      min-block-size: 100%;
      --monitor-bg: #101713;
      --monitor-glow: #24352b;
      --monitor-panel: #19231d;
      --monitor-line: #3a4d40;
      --monitor-ink: #f1f7ef;
      --monitor-muted: #bfd0c3;
      --monitor-accent: #f6aa6b;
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
    if (!isServer) document.title = i18n.getMessage('Help Desk Dashboard');
  }

  render() {
    const number = new Intl.NumberFormat(this.getLocale?.() || 'en');
    const statusLabels = {
      Normal: i18n.getMessage('Normal'),
      Alert: i18n.getMessage('Alert'),
      Down: i18n.getMessage('Down')
    };

    return html`
      <div class="monitor">
        <div class="board">
          <header class="header">
            <p class="data-source">${i18n.getMessage('Simulated data')}</p>
            <h1>${i18n.getMessage('Help Desk Dashboard')}</h1>
          </header>

          <section class="metrics" aria-label=${i18n.getMessage('Key metrics')}>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage('Open Incidents')}
              .value=${number.format(HELPDESK_DEMO.openIncidents)}
            ></x-example-luxhello-eva-stat-tile>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage('Open Requests')}
              .value=${number.format(HELPDESK_DEMO.openRequests)}
            ></x-example-luxhello-eva-stat-tile>
            <x-example-luxhello-eva-stat-tile
              class="metric"
              .label=${i18n.getMessage("Today's Incidents")}
              .value=${number.format(HELPDESK_DEMO.incidentsToday)}
            ></x-example-luxhello-eva-stat-tile>
          </section>

          <div class="detail">
            <section class="panel" aria-labelledby="response-heading">
              <h2 id="response-heading">
                ${i18n.getMessage('P1 Incident {0} SLA Remaining', [HELPDESK_DEMO.incidentNumber])}
              </h2>
              <x-example-luxhello-eva-response-countdown
                remaining-centiseconds=${HELPDESK_DEMO.slaRemainingCentiseconds}
              ></x-example-luxhello-eva-response-countdown>
            </section>
            <section class="panel" aria-labelledby="services-heading">
              <h2 id="services-heading">${i18n.getMessage('Service Status')}</h2>
              <ul class="service-list">
                ${HELPDESK_DEMO.services.map(({name, status}) => html`
                  <li>
                    <span>${name}</span>
                    <x-example-luxhello-eva-status-plate
                      .tone=${SERVICE_STATUS_TONES[status]}
                      .label=${statusLabels[status]}
                      .live=${false}
                    ></x-example-luxhello-eva-status-plate>
                  </li>
                `)}
              </ul>
            </section>
          </div>
        </div>
      </div>
    `;
  }
}
