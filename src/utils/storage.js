const STORAGE_KEY = 'collaboration-platform-data'

export const defaultData = {
  profile: {
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    country: '',
    email: 'user@example.com',
    password: '',
  },
  project: {
    name: '',
    synopsis: '',
  },
  designThinking: {
    empathize: '',
    define: '',
    idea: '',
    prototype: '',
    test: '',
  },
  funding: {
    mvpLink: '',
    founders: '',
    fundingByFounders: '',
    fundingByInvestors: '',
    fundingDeployed: '',
    fundingRequired: '',
    purposeDescription: '',
  },
  fundingTable: [
    { id: '1', expenseHead: 'Development', spent: 5000, toBeSpent: 3000, total: 8000 },
    { id: '2', expenseHead: 'Marketing', spent: 2000, toBeSpent: 4000, total: 6000 },
    { id: '3', expenseHead: 'Infrastructure', spent: 1500, toBeSpent: 2500, total: 4000 },
    { id: '4', expenseHead: 'Legal', spent: 800, toBeSpent: 1200, total: 2000 },
    { id: '5', expenseHead: 'Operations', spent: 1000, toBeSpent: 2000, total: 3000 },
  ],
  collaborators: {
    thinkers: '',
    mentors: '',
    projectPlanners: '',
    potentialInvestors: '',
  },
}

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultData
    return { ...defaultData, ...JSON.parse(raw) }
  } catch {
    return defaultData
  }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
