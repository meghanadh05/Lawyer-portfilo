// Business types come from "Target Customers" in the startup brief.
// The two "repetitive work" examples per type are drawn from the brief's list of common SMB
// problems (customer enquiries, lead follow-ups, appointment scheduling, repeated support
// questions, data entry, reporting). DRAFT — edit to match what you actually offer.
export const segments = [
  { name: 'Clinic', work: ['Appointment scheduling', 'Repeated patient questions'] },
  { name: 'Restaurant', work: ['Enquiries via WhatsApp & social media', 'Repeated customer questions'] },
  { name: 'Real estate', work: ['Lead follow-ups', 'Customer enquiries'] },
  { name: 'Coaching', work: ['Lead follow-ups', 'Appointment scheduling'] },
  { name: 'E-commerce', work: ['Repeated support questions', 'Manual report generation'] },
]

// Stages of the Growth tower (from "Long-Term Growth Strategy" in the brief).
export const towerStages = [
  'Start: one customer problem',
  'Custom service: solve it for one client',
  'Repeated problem: more clients share it',
  'Standardized solution → SaaS / AI product',
]
