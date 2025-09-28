import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Trophy, ShoppingBag, Users, Coins, Settings, Menu, X } from 'lucide-react';

// Import components
import EnhancedScene3D from './EnhancedScene3D';
import TournamentSystem from './web3/TournamentSystem';
import NFTMarketplace from './web3/NFTMarketplace';
import WalletConnector from './web3/WalletConnector';
import { AnimatedContainer, StaggeredText, AnimatedButton } from './animations/FramerMotionUI';

// Navigation component
function Navigation({ currentPage, setCurrentPage, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navItems = [
    { id: 'home', label: 'Arena', icon: Home },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'tokenomics', label: 'Tokenomics', icon: Coins },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                currentPage === item.id
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-white hover:text-cyan-400 hover:bg-cyan-500/10'
              }`}
              onClick={() => setCurrentPage(item.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="absolute top-20 left-4 right-4 bg-gray-900 border border-cyan-500/30 rounded-xl p-6 gaming-glow"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                        currentPage === item.id
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                          : 'text-white hover:text-cyan-400 hover:bg-cyan-500/10'
                      }`}
                      onClick={() => {
                        setCurrentPage(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Community page component
function CommunityPage() {
  const communityStats = [
    { label: 'Discord Members', value: '45,000+', icon: '💬' },
    { label: 'Twitter Followers', value: '28,000+', icon: '🐦' },
    { label: 'Telegram Users', value: '15,000+', icon: '📱' },
    { label: 'YouTube Subscribers', value: '12,000+', icon: '📺' }
  ];

  return (
    <AnimatedContainer className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        <StaggeredText 
          text="Join Our Community"
          className="text-4xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {communityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-gray-900/80 border border-cyan-500/30 rounded-xl p-6 text-center gaming-glow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="bg-gray-900/80 border border-cyan-500/30 rounded-xl p-8 gaming-glow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">🎮 Gaming Discussions</h3>
            <p className="text-gray-300 mb-6">
              Connect with fellow gamers, share strategies, and discuss the latest updates in our active Discord community.
            </p>
            <AnimatedButton variant="primary">
              Join Discord
            </AnimatedButton>
          </motion.div>

          <motion.div
            className="bg-gray-900/80 border border-purple-500/30 rounded-xl p-8 gaming-glow"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-purple-400 mb-4">📈 Market Updates</h3>
            <p className="text-gray-300 mb-6">
              Stay updated with the latest FRT token news, market analysis, and ecosystem developments on our social channels.
            </p>
            <AnimatedButton variant="secondary">
              Follow Twitter
            </AnimatedButton>
          </motion.div>
        </div>
      </div>
    </AnimatedContainer>
  );
}

// Tokenomics page component
function TokenomicsPage() {
  const tokenDistribution = [
    { label: 'Gaming Rewards', percentage: 40, color: 'bg-cyan-500' },
    { label: 'Ecosystem Development', percentage: 25, color: 'bg-purple-500' },
    { label: 'Team & Advisors', percentage: 15, color: 'bg-yellow-500' },
    { label: 'Marketing', percentage: 10, color: 'bg-green-500' },
    { label: 'Liquidity', percentage: 10, color: 'bg-red-500' }
  ];

  return (
    <AnimatedContainer className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        <StaggeredText 
          text="FRT Tokenomics"
          className="text-4xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <motion.div
            className="bg-gray-900/80 border border-cyan-500/30 rounded-xl p-8 gaming-glow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">Token Distribution</h3>
            <div className="space-y-4">
              {tokenDistribution.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${item.color}`}></div>
                    <span className="text-white">{item.label}</span>
                  </div>
                  <span className="text-gray-400 font-semibold">{item.percentage}%</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-gray-900/80 border border-purple-500/30 rounded-xl p-8 gaming-glow"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-purple-400 mb-6">Token Utility</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="text-cyan-400 text-xl">🎮</div>
                <div>
                  <div className="text-white font-semibold">Tournament Entry</div>
                  <div className="text-gray-400 text-sm">Use FRT to enter tournaments and competitions</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="text-purple-400 text-xl">🛒</div>
                <div>
                  <div className="text-white font-semibold">NFT Marketplace</div>
                  <div className="text-gray-400 text-sm">Buy and sell gaming NFTs with FRT tokens</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="text-green-400 text-xl">🗳️</div>
                <div>
                  <div className="text-white font-semibold">Governance</div>
                  <div className="text-gray-400 text-sm">Vote on platform decisions and proposals</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="text-yellow-400 text-xl">💰</div>
                <div>
                  <div className="text-white font-semibold">Staking Rewards</div>
                  <div className="text-gray-400 text-sm">Stake FRT to earn passive rewards</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="bg-gray-900/80 border border-cyan-500/30 rounded-xl p-8 text-center gaming-glow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">Total Supply</h3>
          <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-4">
            1,000,000,000 FRT
          </div>
          <p className="text-gray-400">
            Fixed supply with deflationary mechanisms through tournament burns and staking rewards
          </p>
        </motion.div>
      </div>
    </AnimatedContainer>
  );
}

// Main multi-page application
export default function MultiPageApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when page changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <EnhancedScene3D />;
      case 'tournaments':
        return (
          <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-7xl mx-auto pt-20">
              <TournamentSystem />
            </div>
          </div>
        );
      case 'marketplace':
        return (
          <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-7xl mx-auto pt-20">
              <NFTMarketplace />
            </div>
          </div>
        );
      case 'community':
        return <CommunityPage />;
      case 'tokenomics':
        return <TokenomicsPage />;
      default:
        return <EnhancedScene3D />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-2xl">🏟️</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                FortisArena
              </h1>
              <p className="text-xs text-gray-400">Web3 Gaming Ecosystem</p>
            </div>
          </motion.div>

          <Navigation 
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <WalletConnector />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      {currentPage !== 'home' && (
        <footer className="bg-gray-900 border-t border-cyan-500/30 py-8">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-gray-400">
              © 2024 FortisArena. Built with ❤️ for the gaming community.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
