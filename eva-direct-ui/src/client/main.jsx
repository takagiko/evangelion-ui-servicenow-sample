import React from 'react';
import {createRoot} from 'react-dom/client';
import {HELPDESK_DEMO, SERVICE_STATUS_TONES} from '../../../lux-hello/src/lux/pages/monitor/demo-data.js';
import {EvaResponseCountdown} from '../../../lux-hello/src/lux/pages/monitor/evangelion/response-countdown.react.js';
import {EvaStatTile} from '../../../lux-hello/src/lux/pages/monitor/evangelion/stat-tile.react.js';
import {EvaStatusPlate} from '../../../lux-hello/src/lux/pages/monitor/evangelion/status-plate.react.js';
import './monitor.css';

const COUNTDOWN_LABELS = {
  defaultCaption: 'SLA到達まで',
  internal: '内部'
};

const describeTime = (hours, minutes, seconds, centiseconds) => {
  const hourText = hours ? `${hours} 時間 ` : '';
  const secondsText = `${seconds}.${String(centiseconds).padStart(2, '0')}`;
  return `残り ${hourText}${minutes} 分 ${secondsText} 秒`;
};

function Monitor() {
  const number = new Intl.NumberFormat();

  return (
    <main className="eva-root monitor">
      <div className="board">
        <header className="header">
          <p className="data-source">Simulated data</p>
          <h1>Help Desk Dashboard</h1>
        </header>

        <section className="metrics" aria-label="Key metrics">
          <EvaStatTile
            className="metric"
            label="Open Incidents"
            value={number.format(HELPDESK_DEMO.openIncidents)}
          />
          <EvaStatTile
            className="metric"
            label="Open Requests"
            value={number.format(HELPDESK_DEMO.openRequests)}
          />
          <EvaStatTile
            className="metric"
            label="Today's Incidents"
            value={number.format(HELPDESK_DEMO.incidentsToday)}
          />
        </section>

        <div className="detail">
          <section className="panel response" aria-labelledby="response-heading">
            <h2 id="response-heading">P1 Incident {HELPDESK_DEMO.incidentNumber} SLA Remaining</h2>
            <EvaResponseCountdown
              remainingCentiseconds={HELPDESK_DEMO.slaRemainingCentiseconds}
              labels={COUNTDOWN_LABELS}
              describeTime={describeTime}
            />
          </section>
          <section className="panel" aria-labelledby="services-heading">
            <h2 id="services-heading">Service Status</h2>
            <ul className="service-list">
              {HELPDESK_DEMO.services.map(({name, status}) => (
                <li key={name}>
                  <span>{name}</span>
                  <EvaStatusPlate tone={SERVICE_STATUS_TONES[status]} label={status} live={false} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Monitor />);
