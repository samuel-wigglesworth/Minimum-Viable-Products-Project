export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'India',
  'Germany',
  'France',
  'Japan',
  'Brazil',
  'South Africa',
  'Singapore',
  'United Arab Emirates',
  'Mexico',
  'Netherlands',
  'Sweden',
  'Other',
]

export const GENDERS = ['Male', 'Female', 'Others']

export const NAV_ITEMS = [
  { path: '/profile', label: 'User Profile', icon: 'dashboard' },
  { path: '/projects', label: 'Projects', icon: 'projects' },
  { path: '/design-thinking', label: 'Design Thinking', icon: 'design' },
  { path: '/funding', label: 'Funding', icon: 'funding' },
  { path: '/funding-table', label: 'Funding Table', icon: 'table' },
  { path: '/collaborate', label: 'Collaborate', icon: 'collaborate' },
]

export function calcRowTotal(spent, toBeSpent) {
  const s = parseFloat(spent) || 0
  const t = parseFloat(toBeSpent) || 0
  return s + t
}

export function formatUSD(value) {
  const num = parseFloat(value) || 0
  return num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
}

export function parseEmails(str) {
  return str
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)
}
