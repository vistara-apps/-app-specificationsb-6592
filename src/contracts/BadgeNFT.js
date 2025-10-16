// Badge NFT Contract ABI (ERC-721)
export const BADGE_NFT_ABI = [
  {
    "inputs": [
      {"internalType": "address", "name": "to", "type": "address"},
      {"internalType": "string", "name": "tokenURI", "type": "string"}
    ],
    "name": "mintBadge",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "tokenId", "type": "uint256"}],
    "name": "tokenURI",
    "outputs": [{"internalType": "string", "name": "", "type": "string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "owner", "type": "address"}],
    "name": "balanceOf",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  }
]

// Mock contract address for demo - replace with actual deployed contract
export const BADGE_NFT_ADDRESS = '0x1234567890123456789012345678901234567890'

// Badge metadata template
export const createBadgeMetadata = (eventName = 'Base Check-In', timestamp = Date.now()) => ({
  name: `${eventName} Badge`,
  description: `Digital badge for checking in to ${eventName}`,
  image: 'https://via.placeholder.com/400x400/0052FF/FFFFFF?text=Badge',
  attributes: [
    {
      trait_type: 'Event',
      value: eventName
    },
    {
      trait_type: 'Check-in Time',
      value: new Date(timestamp).toISOString()
    },
    {
      trait_type: 'Network',
      value: 'Base'
    }
  ]
})