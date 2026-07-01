import React from 'react';
import { motion } from 'framer-motion';
import { useCalculatorStore } from '../store/useCalculatorStore';

export const NetworkVisualization: React.FC = () => {
  const { result } = useCalculatorStore();

  // Dynamic spacing based on CIDR (0 = widest, 32 = narrowest)
  // Maps 0-32 to an offset between ~320 and ~60
  const offset = 320 - (result.cidr * 8); 
  const centerX = 400;
  const x1 = centerX - offset;
  const x2 = centerX + offset;

  // Hide the visualization if IP is invalid
  if (!result.isValid) {
    return null;
  }

  const isPointToPoint = result.cidr >= 31;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.0 }}
      className="mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Subnet Topology Visualization</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">Interactive view of the network scale. The width adjusts dynamically based on the CIDR prefix.</p>
        
        <div className="w-full overflow-hidden relative" style={{ minHeight: '220px' }}>
          <svg 
            viewBox="0 0 800 220" 
            className="w-full h-full drop-shadow-lg"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="hostGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Connecting Track (Background) */}
            <motion.line
              animate={{ x1, x2 }}
              y1="90" y2="90"
              stroke="url(#hostGradient)"
              strokeWidth="16"
              strokeLinecap="round"
              className="opacity-30 dark:opacity-20"
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            />

            {/* Connecting Track (Active / Foreground flow) */}
            <motion.line
              animate={{ x1, x2 }}
              y1="90" y2="90"
              stroke="url(#hostGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            />

            {/* Animated Data Particles (Host flow) */}
            {!isPointToPoint && (
              <motion.line
                animate={{ x1, x2 }}
                y1="90" y2="90"
                stroke="#ffffff"
                strokeWidth="3"
                strokeDasharray="8 24"
                initial={{ strokeDashoffset: 0 }}
                animate={{ 
                  x1, 
                  x2, 
                  strokeDashoffset: -100 
                }}
                transition={{ 
                  x1: { type: 'spring', stiffness: 100, damping: 20 },
                  x2: { type: 'spring', stiffness: 100, damping: 20 },
                  strokeDashoffset: { repeat: Infinity, ease: "linear", duration: 2 }
                }}
                className="opacity-70 dark:opacity-50"
              />
            )}

            {/* Center Host Pill */}
            {!isPointToPoint && (
              <motion.g
                animate={{ x: centerX }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              >
                <motion.rect
                  animate={{ 
                    width: Math.max(120, offset - 40),
                    x: -(Math.max(120, offset - 40) / 2)
                  }}
                  y="70"
                  height="40"
                  rx="20"
                  fill="rgba(255, 255, 255, 0.9)"
                  className="dark:fill-gray-900"
                  stroke="url(#hostGradient)"
                  strokeWidth="2"
                  filter="url(#glow)"
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                />
                <motion.text
                  y="95"
                  textAnchor="middle"
                  className="text-sm font-bold fill-gray-800 dark:fill-white font-['Inter']"
                >
                  {result.usableHosts.toLocaleString()} Hosts
                </motion.text>
                
                {/* Host Range text below pill */}
                <motion.text
                  y="125"
                  textAnchor="middle"
                  className="text-xs font-mono fill-gray-500 dark:fill-gray-400"
                >
                  {result.firstHost} - {result.lastHost}
                </motion.text>
              </motion.g>
            )}

            {/* Network Node (Left) */}
            <motion.g
              animate={{ x: x1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            >
              <circle cy="90" r="20" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="4" filter="url(#glow)" className="dark:fill-gray-900" />
              <circle cy="90" r="8" fill="#3b82f6" />
              <text y="145" textAnchor="middle" className="text-sm font-bold fill-gray-800 dark:fill-gray-200 font-['Inter']">Network</text>
              <text y="165" textAnchor="middle" className="text-xs font-mono fill-blue-600 dark:fill-blue-400">{result.networkAddress}</text>
            </motion.g>

            {/* Broadcast Node (Right) */}
            <motion.g
              animate={{ x: x2 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            >
              <circle cy="90" r="20" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="4" filter="url(#glow)" className="dark:fill-gray-900" />
              <circle cy="90" r="8" fill="#8b5cf6" />
              <text y="145" textAnchor="middle" className="text-sm font-bold fill-gray-800 dark:fill-gray-200 font-['Inter']">Broadcast</text>
              <text y="165" textAnchor="middle" className="text-xs font-mono fill-purple-600 dark:fill-purple-400">{result.broadcastAddress}</text>
            </motion.g>

          </svg>
        </div>
      </div>
    </motion.div>
  );
};
