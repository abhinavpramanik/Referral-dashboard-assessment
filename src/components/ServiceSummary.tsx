import type { ServiceSummaryItem } from '../types/referral'
import { formatCurrency } from '../utils/formatCurrency'

interface ServiceSummaryProps {
  summary: ServiceSummaryItem[]
}

const ServiceSummary = ({ summary }: ServiceSummaryProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Service Summary</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Service
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Your Referrals
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Active Referrals
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Ref. Earnings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {summary.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {item.service}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.yourReferrals}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.activeReferrals}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatCurrency(item.totalRefEarnings)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ServiceSummary
