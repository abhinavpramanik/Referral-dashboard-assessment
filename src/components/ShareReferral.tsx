import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Share2 } from 'lucide-react'

interface ShareReferralProps {
  referralLink: string
  referralCode: string
}

const ShareReferral = ({ referralLink, referralCode }: ShareReferralProps) => {
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  const handleCopy = async (text: string, type: 'link' | 'code') => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === 'link') {
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2000)
      } else {
        setCopiedCode(true)
        setTimeout(() => setCopiedCode(false), 2000)
      }
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-100 p-8 mb-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
        <Share2 size={120} />
      </div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-sm">
          <Share2 size={20} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">
          Share Your Referral
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {/* Referral Link */}
        <div className="group">
          <label className="block text-sm font-semibold text-gray-600 mb-2">
            Your Referral Link
          </label>
          <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all shadow-sm group-hover:shadow-md">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 px-4 py-3 bg-transparent text-gray-600 text-sm outline-none"
            />
            <button
              onClick={() => handleCopy(referralLink, 'link')}
              className={`px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium min-w-[110px] transition-all cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-l border-gray-200'
              }`}
            >
              {copiedLink ? (
                <>
                  <Check size={16} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Referral Code */}
        <div className="group">
          <label className="block text-sm font-semibold text-gray-600 mb-2">
            Your Referral Code
          </label>
          <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all shadow-sm group-hover:shadow-md">
            <input
              type="text"
              value={referralCode}
              readOnly
              className="flex-1 px-4 py-3 bg-transparent text-gray-800 text-sm font-mono font-bold tracking-wider outline-none"
            />
            <button
              onClick={() => handleCopy(referralCode, 'code')}
              className={`px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium min-w-[110px] transition-all cursor-pointer ${
                copiedCode
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-l border-gray-200'
              }`}
            >
              {copiedCode ? (
                <>
                  <Check size={16} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ShareReferral
