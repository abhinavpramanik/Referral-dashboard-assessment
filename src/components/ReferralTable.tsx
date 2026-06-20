import { useNavigate } from 'react-router-dom'
import type { Referral } from '../types/referral'
import { formatDate } from '../utils/formatDate'
import { formatCurrency } from '../utils/formatCurrency'

interface ReferralTableProps {
  referrals: Referral[]
}

const ReferralTable = ({ referrals }: ReferralTableProps) => {
  const navigate = useNavigate()

  if (referrals.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <p className="text-gray-400 text-lg">No matching entries</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[550px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Service
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Profit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {referrals.map((referral) => (
              <tr
                key={referral.id}
                onClick={() => navigate(`/referral/${referral.id}`)}
                className="hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  {referral.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {referral.service}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatDate(referral.date)}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {formatCurrency(referral.profit)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ReferralTable
