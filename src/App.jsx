import { WalletConnect } from './components/WalletConnect.jsx'
import { QRCodeSection } from './components/QRCodeSection.jsx'
import { CheckInButton } from './components/CheckInButton.jsx'
import { Logo } from './components/Logo.jsx'
import { MapPin, Calendar, Users } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-light via-blue-50 to-white">
      {/* Header */}
      <header className="flex justify-between items-center p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Base Check-In</h1>
            <p className="text-sm text-gray-600">Digital Badge Minting</p>
          </div>
        </div>
        <WalletConnect />
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 pb-8">
        <div className="space-y-6">
          {/* Event Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-base-blue bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="w-8 h-8 text-base-blue" />
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Base Check-In</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Welcome to our event! Check in below to mint your exclusive digital badge NFT. 
                  This commemorative token proves your attendance and is yours to keep forever.
                </p>
              </div>

              {/* Event Details */}
              <div className="flex justify-center gap-6 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <Calendar className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-500">Live Event</p>
                </div>
                <div className="text-center">
                  <Users className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-500">Base Network</p>
                </div>
              </div>
            </div>
          </div>

          {/* Check-in Button */}
          <CheckInButton />

          {/* QR Code Section */}
          <QRCodeSection />

          {/* Info Footer */}
          <div className="text-center space-y-2 pt-4">
            <p className="text-xs text-gray-500">
              Powered by Base & OnchainKit
            </p>
            <p className="text-xs text-gray-400">
              Your badge will be minted as an ERC-721 NFT on Base
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App