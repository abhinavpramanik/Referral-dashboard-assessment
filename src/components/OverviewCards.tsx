import { motion } from 'framer-motion'
import { Users, Activity, DollarSign, TrendingUp } from 'lucide-react'
import type { Metric } from '../types/referral'

interface OverviewCardsProps {
  metrics: Metric[]
}

const iconMap: Record<string, { icon: React.ElementType, color: string, bg: string }> = {
  'Total Referrals': { icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
  'Active Referrals': { icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  'Total Ref. Earnings': { icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-100' },
  'Conversion Rate': { icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
}

const defaultIcon = { icon: Users, color: 'text-gray-600', bg: 'bg-gray-100' }

const OverviewCards = ({ metrics }: OverviewCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => {
        const { icon: Icon, color, bg } = iconMap[metric.label] || defaultIcon

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150 ${bg}`} />
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`p-3 rounded-xl ${bg} ${color}`}>
                <Icon size={24} strokeWidth={2} />
              </div>
            </div>
            
            <div className="relative z-10">
              <p className="text-sm text-gray-500 font-medium tracking-wide">
                {metric.label}
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-1 tracking-tight">
                {metric.value}
              </p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default OverviewCards
