import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Search, ArrowUpDown, Loader2 } from 'lucide-react'
import { getReferrals } from '../api/referralApi'
import type { ReferralData } from '../types/referral'
import Navbar from '../components/Navbar'
import OverviewCards from '../components/OverviewCards'
import ServiceSummary from '../components/ServiceSummary'
import ShareReferral from '../components/ShareReferral'
import ReferralTable from '../components/ReferralTable'
import Pagination from '../components/Pagination'

const ROWS_PER_PAGE = 10

const Dashboard = () => {
  const [data, setData] = useState<ReferralData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const fetchDashboardData = async (search: string = '', sort: 'asc' | 'desc' = 'desc') => {
    setLoading(true)
    setError('')

    try {
      const response = await getReferrals({ search, sort })
      setData(response.data)
    } catch {
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData('', sortOrder)
  }, [])

  // Search handler with debounce
  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetchDashboardData(value, sortOrder)
    }, 300)
  }

  // Sort handler
  const handleSort = (value: 'asc' | 'desc') => {
    setSortOrder(value)
    setCurrentPage(1)
    fetchDashboardData(searchTerm, value)
  }

  // Pagination calculations
  const referrals = data?.referrals || []
  const totalEntries = referrals.length
  const totalPages = Math.ceil(totalEntries / ROWS_PER_PAGE)
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE
  const endIndex = startIndex + ROWS_PER_PAGE
  const paginatedReferrals = referrals.slice(startIndex, endIndex)

  // Loading State
  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50/50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center flex flex-col items-center">
            <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
            <p className="text-gray-500 font-medium">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error State
  if (error && !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50/50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-red-100">
            <p className="text-red-500 text-lg font-medium mb-6">{error}</p>
            <button
              onClick={() => fetchDashboardData(searchTerm, sortOrder)}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700
                         transition-all font-medium cursor-pointer shadow-sm hover:shadow-md"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Data State
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Referral Dashboard</h1>
          <p className="text-slate-500 mt-2">Track your referrals, earnings, and partner activity in one place.</p>
        </div>

        {/* Overview Metric Cards */}
        {data?.metrics && <OverviewCards metrics={data.metrics} />}

        {/* Service Summary */}
        {data?.serviceSummary && <ServiceSummary summary={data.serviceSummary} />}

        {/* Share Referral */}
        {data?.referralLink && data?.referralCode && (
          <ShareReferral
            referralLink={data.referralLink}
            referralCode={data.referralCode}
          />
        )}

        {/* Search + Sort Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name or service…"
              className="w-full sm:w-80 pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl
                         focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm shadow-sm
                         outline-none transition-all duration-200"
            />
          </div>
          <div className="relative">
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10 pointer-events-none" />
            <select
              value={sortOrder}
              onChange={(e) => handleSort(e.target.value as 'asc' | 'desc')}
              className="pl-10 pr-10 py-2.5 bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl text-sm shadow-sm
                         focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none
                         cursor-pointer transition-all duration-200 appearance-none min-w-[140px]"
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Referral Table */}
        <ReferralTable referrals={paginatedReferrals} />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalEntries={totalEntries}
          rowsPerPage={ROWS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </main>
    </div>
  )
}

export default Dashboard
