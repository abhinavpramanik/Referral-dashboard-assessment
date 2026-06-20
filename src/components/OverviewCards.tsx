import type { Metric } from '../types/referral'

interface OverviewCardsProps {
  metrics: Metric[]
}

const OverviewCards = ({ metrics }: OverviewCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">
            {metric.label}
          </p>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {metric.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default OverviewCards
