import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {DEMO_SCENARIOS} from '../../../lux-hello/src/lux/pages/monitor/scenarios.js';
import {EvaResponseCountdown} from '../../../lux-hello/src/lux/pages/monitor/evangelion/response-countdown.react.js';
import {EvaStatTile} from '../../../lux-hello/src/lux/pages/monitor/evangelion/stat-tile.react.js';
import {EvaStatusPlate} from '../../../lux-hello/src/lux/pages/monitor/evangelion/status-plate.react.js';
import './monitor.css';

const COUNTDOWN_LABELS = {
  defaultCaption: 'Time remaining',
  caption: '表示ラベル',
  hours: '時',
  minutes: '分',
  seconds: '秒',
  start: '開始',
  pause: '一時停止',
  resume: '再開',
  reset: 'リセット',
  idle: '待機',
  running: '稼働',
  paused: '停止',
  expired: '限界'
};

const describeTime = (hours, minutes, seconds) => `残り ${hours} 時間 ${minutes} 分 ${seconds} 秒`;

function Monitor() {
  const [scenarioName, setScenarioName] = useState('normal');
  const impaired = scenarioName === 'degraded';
  const scenario = DEMO_SCENARIOS[scenarioName];
  const tone = impaired ? 'warn' : 'default';
  const number = new Intl.NumberFormat();

  return (
    <main className="eva-root monitor">
      <div className="board">
        <header className="header">
          <div>
            <p className="data-source">Simulated telemetry</p>
            <h1>Operations monitor</h1>
          </div>
          <div className="scenario" role="group" aria-label="Simulation scenario">
            <button type="button" aria-pressed={!impaired} onClick={() => setScenarioName('normal')}>
              Normal
            </button>
            <button type="button" aria-pressed={impaired} onClick={() => setScenarioName('degraded')}>
              Degraded
            </button>
          </div>
        </header>
        <p className="sr-only" role="status">
          {impaired ? 'Degraded telemetry loaded' : 'Normal telemetry loaded'}
        </p>

        <section className="metrics" aria-label="Key metrics">
          <EvaStatTile
            className="metric"
            label="Active incidents"
            value={number.format(scenario.activeIncidents)}
            caption="Target: 5 or fewer"
            tone={tone}
          />
          <EvaStatTile
            className="metric"
            label="API latency"
            value={number.format(scenario.apiLatency)}
            unit="ms"
            caption="p95 over 5 minutes"
            tone={impaired ? 'alert' : 'ok'}
          />
          <EvaStatTile
            className="metric"
            label="Queued jobs"
            value={number.format(scenario.queuedJobs)}
            caption="Awaiting a worker"
            tone={tone}
          />
        </section>

        <div className="detail">
          <section className="panel response" aria-labelledby="response-heading">
            <h2 id="response-heading">Response window</h2>
            <EvaResponseCountdown
              initialSeconds={300}
              labels={COUNTDOWN_LABELS}
              describeTime={describeTime}
            />
          </section>
          <section className="panel" aria-labelledby="services-heading">
            <h2 id="services-heading">Service status</h2>
            <ul className="service-list">
              <li><span>API gateway</span><EvaStatusPlate tone={scenario.gatewayTone} live={false} /></li>
              <li><span>Work queue</span><EvaStatusPlate tone={scenario.queueTone} live={false} /></li>
              <li><span>Data store</span><EvaStatusPlate tone="ok" live={false} /></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Monitor />);
