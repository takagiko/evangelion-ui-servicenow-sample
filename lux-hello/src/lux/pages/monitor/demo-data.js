export const HELPDESK_DEMO = {
  openIncidents: 12,
  openRequests: 8,
  incidentsToday: 25,
  incidentNumber: 'INC0010023',
  slaRemainingCentiseconds: (3600 + 42 * 60 + 38) * 100 + 61,
  services: [
    {name: 'SAP S/4HANA', status: 'Normal'},
    {name: 'M365', status: 'Alert'},
    {name: 'Concur', status: 'Normal'},
    {name: 'Workday', status: 'Normal'},
    {name: 'Salesforce', status: 'Down'}
  ]
};

export const SERVICE_STATUS_TONES = {
  Normal: 'ok',
  Alert: 'warn',
  Down: 'alert'
};
