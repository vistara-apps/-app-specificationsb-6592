import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import toast from 'react-hot-toast'
import { BADGE_NFT_ABI, BADGE_NFT_ADDRESS, createBadgeMetadata } from '../contracts/BadgeNFT.js'

export function useMintBadge() {
  const [isMinting, setIsMinting] = useState(false)
  const { address, isConnected } = useAccount()
  const { writeContract, data: hash, error, isPending } = useWriteContract()
  
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const mintBadge = async (eventName = 'Base Check-In Event') => {
    if (!isConnected || !address) {
      toast.error('Please connect your wallet first')
      return
    }

    setIsMinting(true)
    
    try {
      // Create metadata for the badge
      const metadata = createBadgeMetadata(eventName)
      const tokenURI = `data:application/json;base64,${btoa(JSON.stringify(metadata))}`
      
      // Show loading toast
      const toastId = toast.loading('Minting your badge...')
      
      // Call the mint function (mock implementation)
      // In production, this would call the actual contract
      await writeContract({
        address: BADGE_NFT_ADDRESS,
        abi: BADGE_NFT_ABI,
        functionName: 'mintBadge',
        args: [address, tokenURI],
      })

      // For demo purposes, simulate successful minting
      setTimeout(() => {
        toast.dismiss(toastId)
        toast.success('🎉 Badge minted successfully!', {
          duration: 4000,
          style: {
            background: '#10B981',
            color: 'white',
          },
        })
        setIsMinting(false)
      }, 2000)

    } catch (err) {
      console.error('Minting error:', err)
      toast.error('Failed to mint badge. Please try again.')
      setIsMinting(false)
    }
  }

  return {
    mintBadge,
    isMinting: isMinting || isPending || isConfirming,
    isSuccess: isConfirmed,
    error,
  }
}