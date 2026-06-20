// ─── Referral Data Types ──────────────────────────────

export interface Metric {
  label: string
  value: number | string
}

export interface ServiceSummaryItem {
  service: string
  yourReferrals: number
  activeReferrals: number
  totalRefEarnings: number
}

export interface Referral {
  id: string
  name: string
  service: string
  date: string       // ISO date string: "2026-05-20"
  profit: number     // Raw number: 12345
}

export interface ReferralData {
  metrics: Metric[]
  serviceSummary: ServiceSummaryItem[]
  referralLink: string
  referralCode: string
  referrals: Referral[]
}
