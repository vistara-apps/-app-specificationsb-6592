import { useAccount } from 'wagmi'
import { useMintBadge } from '../hooks/useMintBadge.js'
import { Badge, Loader } from 'lucide-react'

export function CheckInButton() {
  const { isConnected } = useAccount()
  const { mintBadge, isMinting } = useMintBadge()

  const handleCheckIn = () => {
    mintBadge('Base Check-In Event')
  }

  return (
    <div className="space-y-4">
      <button
        onClick={handleCheckIn}
        disabled={!isConnected || isMinting}
        className={`
          w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200
          ${isConnected && !isMinting
            ? 'bg-base-blue text-white hover:bg-blue-600 hover:scale-105 shadow-lg hover:shadow-xl'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }
        `}
      >
        <div className="flex items-center justify-center gap-3">
          {isMinting ? (
            <>
              <Loader className="w-6 h-6 animate-spin" />
              Minting Badge...
            </>
          ) : (
            <>
              <Badge className="w-6 h-6" />
              Check In
            </>
          )}
        </div>
      </button>

      {!isConnected && (
        <p className="text-center text-sm text-gray-500">
          Connect your wallet to check in and mint your badge
        </p>
      )}
    </div>
  )
}