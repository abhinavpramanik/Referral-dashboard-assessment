import { useState } from 'react'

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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Share Your Referral
      </h2>

      {/* Referral Link */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Referral Link
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={referralLink}
            readOnly
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 text-sm"
          />
          <button
            onClick={() => handleCopy(referralLink, 'link')}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium min-w-[90px] transition-all cursor-pointer ${
              copiedLink
                ? 'bg-green-500 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {copiedLink ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Referral Code */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Referral Code
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={referralCode}
            readOnly
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 text-sm font-mono"
          />
          <button
            onClick={() => handleCopy(referralCode, 'code')}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium min-w-[90px] transition-all cursor-pointer ${
              copiedCode
                ? 'bg-green-500 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {copiedCode ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ShareReferral
