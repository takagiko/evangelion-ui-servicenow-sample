export const HELPDESK_DEMO = {
  openIncidents: 12,
  openCatalogItems: 8,
  incidentsToday: 5,
  incidentNumber: 'INC0010023',
  slaRemainingSeconds: 300,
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
