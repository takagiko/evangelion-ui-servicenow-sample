import '@servicenow/sdk/global';
import {Acl, UiPage} from '@servicenow/sdk/core';
import monitorHtml from '../client/index.html';

UiPage({
  $id: Now.ID['evangelion-monitor'],
  endpoint: 'x_example_eva_ui_monitor.do',
  description: 'Evangelion UI monitoring dashboard with simulated telemetry',
  category: 'general',
  direct: true,
  html: monitorHtml
});

Acl({
  $id: Now.ID['evangelion-monitor-read'],
  type: 'ui_page',
  name: 'x_example_eva_ui_monitor',
  operation: 'read',
  roles: ['admin'],
  active: true
});
