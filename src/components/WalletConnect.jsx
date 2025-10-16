import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { coinbaseWallet } from 'wagmi/connectors'
import { Wallet, LogOut } from 'lucide-react'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  const handleConnect = () => {
    connect({ 
      connector: coinbaseWallet({
        appName: 'Base Check-In',
        preference: 'smartWalletOnly',
      })
    })
  }

  if (isConnected) {
    return (
      <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm font-medium text-gray-700">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </span>
        <button
          onClick={() => disconnect()}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <LogOut className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleConnect}
      className="flex items-center gap-2 bg-base-blue text-white px-4 py-2 rounded-full font-medium hover:bg-blue-600 transition-colors"
    >
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </button>
  )
}