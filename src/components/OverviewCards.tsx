import { motion } from 'framer-motion'
import { 
  DollarSign, 
  CreditCard, 
  Link as LinkIcon, 
  Hourglass, 
  Percent, 
  Coins, 
  Users, 
  ArrowLeftRight 
} from 'lucide-react'
import type { Metric } from '../types/referral'

interface OverviewCardsProps {
  metrics: Metric[]
}

const iconMap: Record<string, React.ElementType> = {
  'Total Balance': DollarSign,
  'Discount Percentage': CreditCard,
  'Total Referral': LinkIcon,
  'Discount Amount': Hourglass,
  'Commission Amount': Percent,
  'Total Earning': Coins,
  'Commission Discount': Users,
  'Total Bank Transfer': ArrowLeftRight,
}

const defaultIcon = Users

const OverviewCards = ({ metrics }: OverviewCardsProps) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Overview</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = iconMap[metric.label] || defaultIcon

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow duration-300"
            >
              <div className="bg-indigo-500 text-white p-3 rounded-2xl mb-4">
                <Icon size={20} strokeWidth={2.5} />
              </div>
              
              <div className="mt-auto">
                <p className="text-2xl font-bold text-slate-900 tracking-tight">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  {metric.label}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default OverviewCards

