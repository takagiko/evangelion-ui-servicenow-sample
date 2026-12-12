export const DEMO_SCENARIOS = {
  normal: {
    activeIncidents: 3,
    apiLatency: 142,
    queuedJobs: 8,
    gatewayTone: 'ok',
    queueTone: 'ok'
  },
  degraded: {
    activeIncidents: 12,
    apiLatency: 780,
    queuedJobs: 61,
    gatewayTone: 'alert',
    queueTone: 'warn'
  }
};
