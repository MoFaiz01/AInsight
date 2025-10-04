export const demoCompetitors = [
  { id: 1, name: 'Acme Corp', website: 'https://acme.example', industry: 'Technology', description: 'Innovative tech solutions' },
  { id: 2, name: 'Globex', website: 'https://globex.example', industry: 'Finance', description: 'Global finance powerhouse' },
  { id: 3, name: 'Initech', website: 'https://initech.example', industry: 'Software', description: 'Enterprise software provider' },
]

export const demoInsights = [
  { id: 1, title: 'Product Launch Announced', summary: 'Acme is launching a new AI feature next quarter.', type: 'news', competitor_id: 1, created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString() },
  { id: 2, title: 'Funding Round', summary: 'Globex raised Series B funding to expand operations.', type: 'funding', competitor_id: 2, created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString() },
  { id: 3, title: 'Partnership', summary: 'Initech partners with leading cloud provider.', type: 'partnership', competitor_id: 3, created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString() },
]

export const demoAlerts = [
  { id: 1, type: 'news', competitor_name: 'Acme Corp', message: 'Acme filed new patents', status: 'unread', created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString() },
  { id: 2, type: 'outage', competitor_name: 'Globex', message: 'Reported partial service disruption', status: 'unread', created_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString() },
]
