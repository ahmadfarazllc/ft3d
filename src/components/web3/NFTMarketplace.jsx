import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Eye, Heart, Zap, Star, Filter } from 'lucide-react';

// Mock NFT data
const mockNFTs = [
  {
    id: 1,
    name: "Cyber Warrior Skin",
    description: "Legendary character skin with unique animations",
    price: "150",
    currency: "FRT",
    image: "🤖",
    rarity: "Legendary",
    category: "Character Skins",
    game: "Valorant",
    seller: "0x742d35...5C5C5",
    likes: 234,
    views: 1520,
    isLiked: false,
    attributes: [
      { trait: "Rarity", value: "Legendary" },
      { trait: "Game", value: "Valorant" },
      { trait: "Type", value: "Character Skin" },
      { trait: "Animation", value: "Special Effects" }
    ]
  },
  {
    id: 2,
    name: "Dragon Blade",
    description: "Mythical weapon with fire effects",
    price: "300",
    currency: "FRT",
    image: "🗡️",
    rarity: "Mythical",
    category: "Weapons",
    game: "League of Legends",
    seller: "0x123abc...def456",
    likes: 456,
    views: 2340,
    isLiked: true,
    attributes: [
      { trait: "Rarity", value: "Mythical" },
      { trait: "Game", value: "League of Legends" },
      { trait: "Type", value: "Weapon" },
      { trait: "Effect", value: "Fire Damage" }
    ]
  },
  {
    id: 3,
    name: "Neon Arena",
    description: "Exclusive tournament arena map",
    price: "500",
    currency: "FRT",
    image: "🏟️",
    rarity: "Unique",
    category: "Maps",
    game: "CS2",
    seller: "0x789xyz...abc123",
    likes: 789,
    views: 3450,
    isLiked: false,
    attributes: [
      { trait: "Rarity", value: "Unique" },
      { trait: "Game", value: "CS2" },
      { trait: "Type", value: "Arena Map" },
      { trait: "Theme", value: "Cyberpunk" }
    ]
  },
  {
    id: 4,
    name: "Victory Emote",
    description: "Rare celebration emote for winners",
    price: "75",
    currency: "FRT",
    image: "🎉",
    rarity: "Rare",
    category: "Emotes",
    game: "Fortnite",
    seller: "0x456def...789ghi",
    likes: 123,
    views: 890,
    isLiked: false,
    attributes: [
      { trait: "Rarity", value: "Rare" },
      { trait: "Game", value: "Fortnite" },
      { trait: "Type", value: "Emote" },
      { trait: "Duration", value: "3 seconds" }
    ]
  },
  {
    id: 5,
    name: "Quantum Shield",
    description: "Protective gear with energy absorption",
    price: "200",
    currency: "FRT",
    image: "🛡️",
    rarity: "Epic",
    category: "Armor",
    game: "Apex Legends",
    seller: "0x987fed...321cba",
    likes: 345,
    views: 1670,
    isLiked: true,
    attributes: [
      { trait: "Rarity", value: "Epic" },
      { trait: "Game", value: "Apex Legends" },
      { trait: "Type", value: "Shield" },
      { trait: "Ability", value: "Energy Absorption" }
    ]
  },
  {
    id: 6,
    name: "Holographic Pet",
    description: "AI companion with interactive features",
    price: "120",
    currency: "FRT",
    image: "🐾",
    rarity: "Epic",
    category: "Companions",
    game: "Overwatch",
    seller: "0x654321...987fed",
    likes: 567,
    views: 2100,
    isLiked: false,
    attributes: [
      { trait: "Rarity", value: "Epic" },
      { trait: "Game", value: "Overwatch" },
      { trait: "Type", value: "Pet Companion" },
      { trait: "AI Level", value: "Advanced" }
    ]
  }
];

// NFT Card Component
function NFTCard({ nft, onView, onBuy, onLike }) {
  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Common': return 'text-gray-400 border-gray-400';
      case 'Rare': return 'text-blue-400 border-blue-400';
      case 'Epic': return 'text-purple-400 border-purple-400';
      case 'Legendary': return 'text-yellow-400 border-yellow-400';
      case 'Mythical': return 'text-red-400 border-red-400';
      case 'Unique': return 'text-cyan-400 border-cyan-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  return (
    <motion.div
      className="bg-gray-900/80 border border-cyan-500/30 rounded-xl overflow-hidden hover:border-cyan-500 transition-all duration-300 gaming-glow"
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-6xl">
          {nft.image}
        </div>
        
        <div className="absolute top-3 left-3">
          <div className={`px-2 py-1 rounded-full border text-xs font-semibold ${getRarityColor(nft.rarity)}`}>
            {nft.rarity}
          </div>
        </div>
        
        <div className="absolute top-3 right-3 flex space-x-2">
          <motion.button
            className={`p-2 rounded-full backdrop-blur-sm ${nft.isLiked ? 'bg-red-500/20 text-red-400' : 'bg-black/20 text-gray-400'} hover:scale-110 transition-all`}
            onClick={() => onLike(nft.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart size={16} fill={nft.isLiked ? 'currentColor' : 'none'} />
          </motion.button>
          
          <motion.button
            className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-gray-400 hover:text-white hover:scale-110 transition-all"
            onClick={() => onView(nft)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Eye size={16} />
          </motion.button>
        </div>
        
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2">
            <div className="text-white font-semibold text-sm">{nft.name}</div>
            <div className="text-gray-300 text-xs">{nft.game}</div>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{nft.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3 text-xs text-gray-400">
            <div className="flex items-center space-x-1">
              <Heart size={12} />
              <span>{nft.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye size={12} />
              <span>{nft.views}</span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-white font-bold text-lg">{nft.price} {nft.currency}</div>
            <div className="text-gray-400 text-xs">~${(parseFloat(nft.price) * 0.1).toFixed(2)}</div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <motion.button
            className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            onClick={() => onBuy(nft)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart size={16} />
            <span>Buy Now</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// NFT Details Modal
function NFTModal({ nft, isOpen, onClose, onBuy }) {
  if (!nft) return null;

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
            className="bg-gray-900 border border-cyan-500/30 rounded-2xl p-8 max-w-4xl w-full gaming-glow max-h-[80vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center text-8xl mb-4">
                  {nft.image}
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-cyan-400 font-semibold mb-3">Attributes</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {nft.attributes.map((attr, index) => (
                      <div key={index} className="bg-gray-700 rounded-lg p-2">
                        <div className="text-gray-400 text-xs">{attr.trait}</div>
                        <div className="text-white font-semibold text-sm">{attr.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">{nft.name}</h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
                
                <p className="text-gray-300 mb-6">{nft.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Category:</span>
                    <span className="text-white">{nft.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Game:</span>
                    <span className="text-white">{nft.game}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Seller:</span>
                    <span className="text-white font-mono">{nft.seller}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Likes:</span>
                    <span className="text-white">{nft.likes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Views:</span>
                    <span className="text-white">{nft.views}</span>
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">{nft.price} {nft.currency}</div>
                    <div className="text-gray-400">~${(parseFloat(nft.price) * 0.1).toFixed(2)} USD</div>
                  </div>
                </div>
                
                <motion.button
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 px-6 rounded-lg font-bold hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                  onClick={() => onBuy(nft)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingCart size={20} />
                  <span>Purchase NFT</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Main NFT Marketplace Component
export default function NFTMarketplace() {
  const [nfts, setNfts] = useState(mockNFTs);
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['all', 'Character Skins', 'Weapons', 'Maps', 'Emotes', 'Armor', 'Companions'];
  const sortOptions = ['newest', 'price-low', 'price-high', 'popular'];

  const filteredAndSortedNFTs = nfts
    .filter(nft => filter === 'all' || nft.category === filter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return parseFloat(a.price) - parseFloat(b.price);
        case 'price-high':
          return parseFloat(b.price) - parseFloat(a.price);
        case 'popular':
          return b.likes - a.likes;
        default:
          return b.id - a.id;
      }
    });

  const handleLike = (nftId) => {
    setNfts(nfts.map(nft => 
      nft.id === nftId 
        ? { ...nft, isLiked: !nft.isLiked, likes: nft.isLiked ? nft.likes - 1 : nft.likes + 1 }
        : nft
    ));
  };

  const handleView = (nft) => {
    setSelectedNFT(nft);
    setIsModalOpen(true);
    
    // Increment view count
    setNfts(nfts.map(n => 
      n.id === nft.id ? { ...n, views: n.views + 1 } : n
    ));
  };

  const handleBuy = (nft) => {
    alert(`Purchasing ${nft.name} for ${nft.price} ${nft.currency}!`);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">NFT Marketplace</h2>
        
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-800 border border-cyan-500/30 text-white rounded-lg px-4 py-2 focus:border-cyan-500 outline-none"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-800 border border-cyan-500/30 text-white rounded-lg px-4 py-2 focus:border-cyan-500 outline-none"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedNFTs.map((nft, index) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NFTCard
              nft={nft}
              onView={handleView}
              onBuy={handleBuy}
              onLike={handleLike}
            />
          </motion.div>
        ))}
      </div>

      <NFTModal
        nft={selectedNFT}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBuy={handleBuy}
      />
    </div>
  );
}
