import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, Clock, Coins, Zap, Star } from 'lucide-react';

// Mock tournament data
const mockTournaments = [
  {
    id: 1,
    name: "Cyber Champions League",
    game: "Valorant",
    prizePool: "50,000",
    currency: "FRT",
    participants: 128,
    maxParticipants: 256,
    startTime: "2024-01-15T18:00:00Z",
    status: "upcoming",
    entryFee: "100",
    difficulty: "Pro",
    image: "🎯"
  },
  {
    id: 2,
    name: "Arena Masters",
    game: "League of Legends",
    prizePool: "25,000",
    currency: "FRT",
    participants: 64,
    maxParticipants: 128,
    startTime: "2024-01-12T20:00:00Z",
    status: "live",
    entryFee: "50",
    difficulty: "Elite",
    image: "⚔️"
  },
  {
    id: 3,
    name: "Rookie Rising",
    game: "CS2",
    prizePool: "10,000",
    currency: "FRT",
    participants: 32,
    maxParticipants: 64,
    startTime: "2024-01-10T16:00:00Z",
    status: "completed",
    entryFee: "25",
    difficulty: "Beginner",
    image: "🔫"
  },
  {
    id: 4,
    name: "Blockchain Battles",
    game: "Fortnite",
    prizePool: "75,000",
    currency: "FRT",
    participants: 200,
    maxParticipants: 512,
    startTime: "2024-01-20T19:00:00Z",
    status: "upcoming",
    entryFee: "150",
    difficulty: "Championship",
    image: "🏆"
  }
];

// Tournament card component
function TournamentCard({ tournament, onJoin, onView }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return 'text-green-400 border-green-400';
      case 'upcoming': return 'text-yellow-400 border-yellow-400';
      case 'completed': return 'text-gray-400 border-gray-400';
      default: return 'text-cyan-400 border-cyan-400';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400';
      case 'Pro': return 'text-yellow-400';
      case 'Elite': return 'text-orange-400';
      case 'Championship': return 'text-red-400';
      default: return 'text-cyan-400';
    }
  };

  const formatTimeRemaining = (startTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const diff = start - now;
    
    if (diff <= 0) return "Started";
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  return (
    <motion.div
      className="bg-gray-900/80 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 gaming-glow"
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{tournament.image}</div>
          <div>
            <h3 className="text-white font-bold text-lg">{tournament.name}</h3>
            <p className="text-gray-400 text-sm">{tournament.game}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full border text-xs font-semibold ${getStatusColor(tournament.status)}`}>
          {tournament.status.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Coins className="text-yellow-400" size={16} />
          <div>
            <div className="text-white font-semibold">{tournament.prizePool} {tournament.currency}</div>
            <div className="text-gray-400 text-xs">Prize Pool</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Users className="text-cyan-400" size={16} />
          <div>
            <div className="text-white font-semibold">{tournament.participants}/{tournament.maxParticipants}</div>
            <div className="text-gray-400 text-xs">Participants</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className="text-purple-400" size={16} />
          <div>
            <div className="text-white font-semibold">{formatTimeRemaining(tournament.startTime)}</div>
            <div className="text-gray-400 text-xs">Time Remaining</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Star className="text-orange-400" size={16} />
          <div>
            <div className={`font-semibold ${getDifficultyColor(tournament.difficulty)}`}>{tournament.difficulty}</div>
            <div className="text-gray-400 text-xs">Difficulty</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-gray-400">Entry Fee: </span>
          <span className="text-white font-semibold">{tournament.entryFee} FRT</span>
        </div>
        
        <div className="flex space-x-2">
          <motion.button
            className="px-4 py-2 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-black transition-all duration-300 text-sm"
            onClick={() => onView(tournament)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Details
          </motion.button>
          
          {tournament.status === 'upcoming' && (
            <motion.button
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg hover:scale-105 transition-all duration-300 text-sm font-semibold"
              onClick={() => onJoin(tournament)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Tournament
            </motion.button>
          )}
          
          {tournament.status === 'live' && (
            <motion.button
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:scale-105 transition-all duration-300 text-sm font-semibold"
              onClick={() => onView(tournament)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Watch Live
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Tournament details modal
function TournamentModal({ tournament, isOpen, onClose, onJoin }) {
  if (!tournament) return null;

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
            className="bg-gray-900 border border-cyan-500/30 rounded-2xl p-8 max-w-2xl w-full gaming-glow max-h-[80vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{tournament.image}</div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{tournament.name}</h2>
                  <p className="text-gray-400">{tournament.game} Tournament</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-cyan-400 font-semibold mb-2">Prize Distribution</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">1st Place:</span>
                      <span className="text-white font-semibold">50% ({(parseInt(tournament.prizePool) * 0.5).toLocaleString()} FRT)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">2nd Place:</span>
                      <span className="text-white font-semibold">30% ({(parseInt(tournament.prizePool) * 0.3).toLocaleString()} FRT)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">3rd Place:</span>
                      <span className="text-white font-semibold">20% ({(parseInt(tournament.prizePool) * 0.2).toLocaleString()} FRT)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-purple-400 font-semibold mb-2">Tournament Rules</h3>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Single elimination bracket</li>
                    <li>• Best of 3 matches</li>
                    <li>• No cheating or exploits</li>
                    <li>• Must use verified accounts</li>
                    <li>• Stream delay required</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-green-400 font-semibold mb-2">Tournament Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Start Time:</span>
                      <span className="text-white">{new Date(tournament.startTime).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">~4 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Format:</span>
                      <span className="text-white">Single Elimination</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Platform:</span>
                      <span className="text-white">PC/Console</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-yellow-400 font-semibold mb-2">Requirements</h3>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Minimum rank: Gold</li>
                    <li>• Account age: 30+ days</li>
                    <li>• KYC verification required</li>
                    <li>• Discord for communication</li>
                    <li>• Stable internet connection</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-lg">
                <span className="text-gray-400">Entry Fee: </span>
                <span className="text-white font-bold">{tournament.entryFee} FRT</span>
              </div>
              
              {tournament.status === 'upcoming' && (
                <motion.button
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-bold hover:scale-105 transition-all duration-300"
                  onClick={() => onJoin(tournament)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join Tournament
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Main tournament system component
export default function TournamentSystem() {
  const [tournaments, setTournaments] = useState(mockTournaments);
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const filteredTournaments = tournaments.filter(tournament => {
    if (filter === 'all') return true;
    return tournament.status === filter;
  });

  const handleJoinTournament = (tournament) => {
    // Mock join tournament logic
    alert(`Joining ${tournament.name}! Entry fee: ${tournament.entryFee} FRT`);
    setIsModalOpen(false);
  };

  const handleViewTournament = (tournament) => {
    setSelectedTournament(tournament);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Active Tournaments</h2>
        
        <div className="flex space-x-2">
          {['all', 'live', 'upcoming', 'completed'].map((status) => (
            <motion.button
              key={status}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                filter === status 
                  ? 'bg-cyan-500 text-black' 
                  : 'border border-cyan-500/30 text-cyan-400 hover:border-cyan-500'
              }`}
              onClick={() => setFilter(status)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTournaments.map((tournament, index) => (
          <motion.div
            key={tournament.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TournamentCard
              tournament={tournament}
              onJoin={handleJoinTournament}
              onView={handleViewTournament}
            />
          </motion.div>
        ))}
      </div>

      <TournamentModal
        tournament={selectedTournament}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJoin={handleJoinTournament}
      />
    </div>
  );
}
