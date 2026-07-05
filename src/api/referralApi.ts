import axios from 'axios'
import Cookies from 'js-cookie'
import { formatCurrency } from '../utils/formatCurrency'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// ─── Axios Instance ───────────────────────────────────────────
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Request Interceptor ─────────────────────────────────────
// Automatically attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('jwt_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// ─── Response Interceptor ────────────────────────────────────
// Handle 401 responses globally (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('jwt_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ─── Mock Mode Configuration ────────────────────────────────
const isMockEnabled =
  !API_BASE_URL ||
  API_BASE_URL.includes('stagingmentorpal.asendia.tech') ||
  import.meta.env.VITE_MOCK_API === 'true'

// ─── Mock Database ───────────────────────────────────────────
const MOCK_REFERRALS = [
  { id: 'REF-001', name: 'Alice Vance', service: 'Web Development', date: '2026-05-20', profit: 4500 },
  { id: 'REF-002', name: 'Michael Scott', service: 'SEO & Digital Marketing', date: '2026-05-18', profit: 2200 },
  { id: 'REF-003', name: 'Pam Beesly', service: 'UI/UX Design', date: '2026-05-15', profit: 1800 },
  { id: 'REF-004', name: 'Jim Halpert', service: 'Mobile App Development', date: '2026-05-12', profit: 6500 },
  { id: 'REF-005', name: 'Dwight Schrute', service: 'Cloud Solutions', date: '2026-05-10', profit: 8000 },
  { id: 'REF-006', name: 'Angela Martin', service: 'Cybersecurity Consultation', date: '2026-05-08', profit: 3200 },
  { id: 'REF-007', name: 'Stanley Hudson', service: 'Web Development', date: '2026-05-05', profit: 4100 },
  { id: 'REF-008', name: 'Kevin Malone', service: 'SEO & Digital Marketing', date: '2026-05-01', profit: 1500 },
  { id: 'REF-009', name: 'Oscar Martinez', service: 'Cloud Solutions', date: '2026-04-28', profit: 5400 },
  { id: 'REF-010', name: 'Phyllis Vance', service: 'UI/UX Design', date: '2026-04-25', profit: 2100 },
  { id: 'REF-011', name: 'Andy Bernard', service: 'Mobile App Development', date: '2026-04-22', profit: 5900 },
  { id: 'REF-012', name: 'Toby Flenderson', service: 'Cybersecurity Consultation', date: '2026-04-18', profit: 2800 },
  { id: 'REF-013', name: 'Creed Bratton', service: 'Web Development', date: '2026-04-15', profit: 7000 },
  { id: 'REF-014', name: 'Kelly Kapoor', service: 'SEO & Digital Marketing', date: '2026-04-12', profit: 1700 },
  { id: 'REF-015', name: 'Ryan Howard', service: 'Cloud Solutions', date: '2026-04-09', profit: 4800 },
  { id: 'REF-016', name: 'Meredith Palmer', service: 'UI/UX Design', date: '2026-04-05', profit: 1900 },
  { id: 'REF-017', name: 'Darryl Philbin', service: 'Mobile App Development', date: '2026-04-02', profit: 6200 },
  { id: 'REF-018', name: 'Erin Hannon', service: 'Cybersecurity Consultation', date: '2026-03-29', profit: 2500 },
  { id: 'REF-019', name: 'Gabe Lewis', service: 'Web Development', date: '2026-03-26', profit: 3900 },
  { id: 'REF-020', name: 'Robert California', service: 'SEO & Digital Marketing', date: '2026-03-22', profit: 3000 },
  { id: 'REF-021', name: 'David Wallace', service: 'Cloud Solutions', date: '2026-03-18', profit: 9500 },
  { id: 'REF-022', name: 'Jan Levinson', service: 'UI/UX Design', date: '2026-03-15', profit: 2700 },
  { id: 'REF-023', name: 'Roy Anderson', service: 'Mobile App Development', date: '2026-03-11', profit: 4300 },
  { id: 'REF-024', name: 'Karen Filippelli', service: 'Cybersecurity Consultation', date: '2026-03-08', profit: 3100 },
  { id: 'REF-025', name: 'Todd Packer', service: 'Web Development', date: '2026-03-05', profit: 4600 },
  { id: 'REF-026', name: 'Holly Flax', service: 'SEO & Digital Marketing', date: '2026-03-01', profit: 2300 },
  { id: 'REF-027', name: 'Pete Miller', service: 'Cloud Solutions', date: '2026-02-26', profit: 5100 },
  { id: 'REF-028', name: 'Clark Green', service: 'UI/UX Design', date: '2026-02-22', profit: 1600 },
  { id: 'REF-029', name: 'Nelly Bertram', service: 'Mobile App Development', date: '2026-02-18', profit: 5800 },
  { id: 'REF-030', name: 'Jo Bennett', service: 'Cybersecurity Consultation', date: '2026-02-15', profit: 7500 },
  { id: 'REF-031', name: 'Deangelo Vickers', service: 'Web Development', date: '2026-02-11', profit: 4000 },
  { id: 'REF-032', name: 'Charles Miner', service: 'SEO & Digital Marketing', date: '2026-02-08', profit: 2900 },
  { id: 'REF-033', name: 'Danny Cordray', service: 'Cloud Solutions', date: '2026-02-04', profit: 4900 },
  { id: 'REF-034', name: 'Kathy Nicholls', service: 'UI/UX Design', date: '2026-01-28', profit: 1800 },
  { id: 'REF-035', name: 'Val Johnson', service: 'Mobile App Development', date: '2026-01-25', profit: 5300 },
  { id: 'REF-036', name: 'Nate Nickerson', service: 'Cybersecurity Consultation', date: '2026-01-21', profit: 2000 },
  { id: 'REF-037', name: 'Mose Schrute', service: 'Web Development', date: '2026-01-18', profit: 3500 },
  { id: 'REF-038', name: 'Zeke Schrute', service: 'SEO & Digital Marketing', date: '2026-01-14', profit: 1200 },
  { id: 'REF-039', name: 'Ravi Kumar', service: 'Cloud Solutions', date: '2026-01-10', profit: 5200 },
  { id: 'REF-040', name: 'Isabel Poreba', service: 'UI/UX Design', date: '2026-01-07', profit: 2400 },
  { id: 'REF-041', name: 'Bob Vance', service: 'Mobile App Development', date: '2026-01-04', profit: 7200 },
  { id: 'REF-042', name: 'Carol Stills', service: 'Cybersecurity Consultation', date: '2026-01-01', profit: 1500 },
  { id: 'REF-043', name: 'Vikram Singh', service: 'Web Development', date: '2025-12-28', profit: 6000 },
  { id: 'REF-044', name: 'AJ Mason', service: 'SEO & Digital Marketing', date: '2025-12-25', profit: 1900 },
  { id: 'REF-045', name: 'Zack Cherry', service: 'Cloud Solutions', date: '2025-12-20', profit: 5700 },
]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

interface GetReferralsParams {
  search?: string
  sort?: 'asc' | 'desc'
}

// ─── Auth API ─────────────────────────────────────────────────
export const login = async (email: string, password: string): Promise<any> => {
  if (isMockEnabled) {
    await delay(300)
    if (email === import.meta.env.VITE_LOGIN_EMAIL && password === import.meta.env.VITE_LOGIN_PASSWORD) {
      return {
        status: 200,
        data: { jwt_token: 'mock-jwt-token-admin-12345' },
      }
    }
    const error: any = new Error('Request failed with status code 401')
    error.response = {
      status: 401,
      data: { message: 'Invalid email or password' },
    }
    throw error
  }
  return api.post('/api/auth/signin', { email, password })
}

// ─── Referrals API ────────────────────────────────────────────
export const getReferrals = async (params?: GetReferralsParams): Promise<any> => {
  if (isMockEnabled) {
    await delay(300)

    let filtered = [...MOCK_REFERRALS]

    // 1. Search filter
    if (params?.search) {
      const q = params.search.toLowerCase()
      filtered = filtered.filter(
        (ref) =>
          ref.name.toLowerCase().includes(q) ||
          ref.service.toLowerCase().includes(q)
      )
    }

    // 2. Sort by date
    if (params?.sort) {
      const order = params.sort
      filtered.sort((a, b) => {
        const timeA = new Date(a.date).getTime()
        const timeB = new Date(b.date).getTime()
        return order === 'asc' ? timeA - timeB : timeB - timeA
      })
    } else {
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }

    // 3. Compute dynamic overall metrics
    const totalBalanceValue = filtered.reduce((sum, r) => sum + r.profit, 0)
    const discountAmountValue = totalBalanceValue * 0.05
    const commissionAmountValue = totalBalanceValue * 0.1
    const totalEarningValue = totalBalanceValue - discountAmountValue - commissionAmountValue
    const totalBankTransferValue = totalEarningValue * 0.8
    const totalReferralValue = filtered.length

    const activeReferralsCount = filtered.filter(
      (r) => new Date(r.date).getTime() >= new Date('2026-01-01').getTime()
    ).length
    const discountPercentageValue = totalReferralValue > 0 ? Math.round((activeReferralsCount / totalReferralValue) * 60) : 0
    const commissionDiscountValue = totalReferralValue > 0 ? Math.round((activeReferralsCount / totalReferralValue) * 40) : 0

    const metrics = [
      { label: 'Total Balance', value: formatCurrency(totalBalanceValue) },
      { label: 'Discount Percentage', value: `${discountPercentageValue}%` },
      { label: 'Total Referral', value: totalReferralValue.toString() },
      { label: 'Discount Amount', value: formatCurrency(discountAmountValue) },
      { label: 'Commission Amount', value: formatCurrency(commissionAmountValue) },
      { label: 'Total Earning', value: formatCurrency(totalEarningValue) },
      { label: 'Commission Discount', value: `${commissionDiscountValue}%` },
      { label: 'Total Bank Transfer', value: formatCurrency(totalBankTransferValue) },
    ]

    // 4. Compute dynamic service summary
    const serviceMap: { [key: string]: { total: number; active: number; profit: number } } = {}
    MOCK_REFERRALS.forEach((ref) => {
      if (!serviceMap[ref.service]) {
        serviceMap[ref.service] = { total: 0, active: 0, profit: 0 }
      }
      serviceMap[ref.service].total += 1
      if (new Date(ref.date).getTime() >= new Date('2026-01-01').getTime()) {
        serviceMap[ref.service].active += 1
      }
      serviceMap[ref.service].profit += ref.profit
    })

    const serviceSummary = Object.keys(serviceMap).map((serviceName) => ({
      service: serviceName,
      yourReferrals: serviceMap[serviceName].total,
      activeReferrals: serviceMap[serviceName].active,
      totalRefEarnings: serviceMap[serviceName].profit,
    }))

    return {
      status: 200,
      data: {
        metrics,
        serviceSummary,
        referralLink: 'https://gobusiness.com/refer?code=REF-GOBIZ-99',
        referralCode: 'REF-GOBIZ-99',
        referrals: filtered,
      },
    }
  }

  return api.get('/api/referrals', { params })
}

export const getReferralById = async (id: string): Promise<any> => {
  if (isMockEnabled) {
    await delay(200)
    const found = MOCK_REFERRALS.find((r) => r.id === id)
    if (found) {
      return {
        status: 200,
        data: found,
      }
    }
    const error: any = new Error('Request failed with status code 404')
    error.response = {
      status: 404,
      data: { message: 'Referral not found' },
    }
    throw error
  }

  return api.get('/api/referrals', { params: { id } })
}
