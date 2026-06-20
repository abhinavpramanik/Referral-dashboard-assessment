import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import type { ServiceSummaryItem } from '../types/referral'
import { formatCurrency } from '../utils/formatCurrency'

interface ServiceSummaryProps {
  summary: ServiceSummaryItem[]
}

const ServiceSummary = ({ summary }: ServiceSummaryProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-100 mb-8 overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-gray-100/50 bg-white/50 flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Briefcase size={20} />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Service Summary</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Service
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Your Referrals
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Active Referrals
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Total Ref. Earnings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {summary.map((item, index) => (
              <tr key={index} className="hover:bg-blue-50/50 transition-colors duration-200 group">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                  {item.service}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-gray-100 text-gray-800">
                    {item.yourReferrals}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-emerald-100 text-emerald-800">
                    {item.activeReferrals}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                  {formatCurrency(item.totalRefEarnings)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default ServiceSummary
