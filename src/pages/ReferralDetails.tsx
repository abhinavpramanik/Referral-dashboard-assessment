import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getReferralById } from '../api/referralApi'
import type { Referral } from '../types/referral'
import { formatDate } from '../utils/formatDate'
import { formatCurrency } from '../utils/formatCurrency'
import Navbar from '../components/Navbar'

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-100 last:border-0">
    <span className="text-sm font-medium text-gray-500 sm:w-44 shrink-0">{label}</span>
    <span className="text-sm text-gray-900 mt-1 sm:mt-0 font-medium">{value}</span>
  </div>
)

const ReferralDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [referral, setReferral] = useState<Referral | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReferral = async () => {
      if (!id) return

      try {
        const response = await getReferralById(id)
        setReferral(response.data)
      } catch {
        setError('Failed to load referral details.')
      } finally {
        setLoading(false)
      }
    }

    fetchReferral()
  }, [id])

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  // Error State
  if (error || !referral) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)]">
          <p className="text-red-500 text-lg">{error || 'Referral not found.'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-blue-600 hover:text-blue-700 hover:underline font-medium cursor-pointer"
          >
            ← Back to dashboard
          </button>
        </div>
      </div>
    )
  }

  // Data State
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Back Navigation */}
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:text-blue-700 hover:underline mb-6 inline-flex items-center gap-1 font-medium cursor-pointer"
        >
          ← Back to dashboard
        </button>

        {/* Detail Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900">Referral Details</h1>
          </div>

          <div className="p-6 space-y-1">
            <DetailRow label="Referral ID" value={referral.id} />
            <DetailRow label="Partner Name" value={referral.name} />
            <DetailRow label="Service Name" value={referral.service} />
            <DetailRow label="Date" value={formatDate(referral.date)} />
            <DetailRow label="Profit" value={formatCurrency(referral.profit)} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default ReferralDetails
