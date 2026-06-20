import { useState, useEffect, useRef } from 'react'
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
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error State
  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <p className="text-red-500 text-lg">{error}</p>
            <button
              onClick={() => fetchDashboardData(searchTerm, sortOrder)}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700
                         transition-colors font-medium cursor-pointer"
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
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1 sm:flex-none">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name or service…"
              className="w-full sm:w-80 pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm
                         outline-none transition-shadow"
            />
          </div>
          <select
            value={sortOrder}
            onChange={(e) => handleSort(e.target.value as 'asc' | 'desc')}
            className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none
                       cursor-pointer"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>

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
