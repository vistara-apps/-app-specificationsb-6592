import QRCode from 'qrcode.react'
import { Share2, Copy } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export function QRCodeSection() {
  const [showQR, setShowQR] = useState(false)
  const currentUrl = window.location.href

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl)
      toast.success('Link copied to clipboard!')
    } catch (err) {
      toast.error('Failed to copy link')
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Share Event</h3>
        <button
          onClick={() => setShowQR(!showQR)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Share2 className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {showQR && (
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-white rounded-lg border">
              <QRCode
                value={currentUrl}
                size={150}
                level="M"
                includeMargin={true}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
            <span className="text-sm text-gray-600 flex-1 truncate">
              {currentUrl}
            </span>
            <button
              onClick={copyToClipboard}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <Copy className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      )}

      {!showQR && (
        <p className="text-gray-600 text-sm">
          Share this QR code to let others check in to the event
        </p>
      )}
    </div>
  )
}