import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Shield, Zap, Globe } from 'lucide-react';

// Mock Web3 connection (in real app, use wagmi, web3modal, or similar)
const mockWallets = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect using MetaMask wallet',
    installed: true
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Connect using WalletConnect protocol',
    installed: true
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    icon: '🔵',
    description: 'Connect using Coinbase Wallet',
    installed: false
  },
  {
    id: 'phantom',
    name: 'Phantom',
    icon: '👻',
    description: 'Connect using Phantom wallet',
    installed: false
  }
];

// Wallet connection modal
function WalletModal({ isOpen, onClose, onConnect }) {
  const [connecting, setConnecting] = useState(null);
  
  const handleConnect = async (walletId) => {
    setConnecting(walletId);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful connection
    const mockAccount = {
      address: '0x742d35Cc6634C0532925a3b8D4C2C4e0C5C5C5C5',
      balance: '1.234',
      network: 'Ethereum Mainnet'
    };
    
    onConnect(mockAccount);
    setConnecting(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gray-900 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full gaming-glow"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Connect Wallet</h2>
              <p className="text-gray-400">Choose your preferred wallet to connect to FortisArena</p>
            </div>
            
            <div className="space-y-3">
              {mockWallets.map((wallet) => (
                <motion.button
                  key={wallet.id}
                  className={`w-full p-4 rounded-lg border transition-all duration-300 ${
                    wallet.installed 
                      ? 'border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10' 
                      : 'border-gray-600 opacity-50 cursor-not-allowed'
                  }`}
                  onClick={() => wallet.installed && handleConnect(wallet.id)}
                  disabled={!wallet.installed || connecting}
                  whileHover={wallet.installed ? { scale: 1.02 } : {}}
                  whileTap={wallet.installed ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{wallet.icon}</div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-semibold">{wallet.name}</div>
                      <div className="text-sm text-gray-400">{wallet.description}</div>
                    </div>
                    {connecting === wallet.id && (
                      <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                    )}
                    {!wallet.installed && (
                      <div className="text-xs text-gray-500">Not Installed</div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Connected wallet display
function ConnectedWallet({ account, onDisconnect }) {
  const [showDetails, setShowDetails] = useState(false);
  
  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="relative">
      <motion.button
        className="flex items-center space-x-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-full px-4 py-2 hover:border-cyan-500 transition-all duration-300"
        onClick={() => setShowDetails(!showDetails)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
          <Wallet size={16} className="text-white" />
        </div>
        <div className="text-left">
          <div className="text-white font-semibold text-sm">{formatAddress(account.address)}</div>
          <div className="text-cyan-400 text-xs">{account.balance} ETH</div>
        </div>
      </motion.button>
      
      <AnimatePresence>
        {showDetails && (
          <motion.div
            className="absolute top-full right-0 mt-2 bg-gray-900 border border-cyan-500/30 rounded-lg p-4 min-w-[250px] gaming-glow"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="space-y-3">
              <div>
                <div className="text-gray-400 text-xs">Address</div>
                <div className="text-white font-mono text-sm">{account.address}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs">Balance</div>
                <div className="text-white font-semibold">{account.balance} ETH</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs">Network</div>
                <div className="text-white">{account.network}</div>
              </div>
              <hr className="border-gray-700" />
              <button
                onClick={onDisconnect}
                className="w-full text-red-400 hover:text-red-300 transition-colors text-sm"
              >
                Disconnect Wallet
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Main wallet connector component
export default function WalletConnector() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [connectedAccount, setConnectedAccount] = useState(null);
  
  // Check for existing connection on mount
  useEffect(() => {
    const savedAccount = localStorage.getItem('fortis_wallet');
    if (savedAccount) {
      setConnectedAccount(JSON.parse(savedAccount));
    }
  }, []);
  
  const handleConnect = (account) => {
    setConnectedAccount(account);
    localStorage.setItem('fortis_wallet', JSON.stringify(account));
  };
  
  const handleDisconnect = () => {
    setConnectedAccount(null);
    localStorage.removeItem('fortis_wallet');
  };

  if (connectedAccount) {
    return (
      <ConnectedWallet 
        account={connectedAccount} 
        onDisconnect={handleDisconnect} 
      />
    );
  }

  return (
    <>
      <motion.button
        className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-all duration-300 gaming-glow"
        onClick={() => setIsModalOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Wallet size={20} />
        <span>Connect Wallet</span>
      </motion.button>
      
      <WalletModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConnect={handleConnect}
      />
    </>
  );
}
