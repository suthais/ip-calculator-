import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

import { useCalculatorStore } from '../store/useCalculatorStore';

export const HistoryPreview: React.FC<{ onViewAll?: () => void }> = ({ onViewAll }) => {
  const { history, loadHistoryItem } = useCalculatorStore();
  
  // Show up to 3 recent items
  const recentHistory = history.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20"
    >
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-gray-900 dark:text-white">
            <Clock size={20} />
            <h3 className="text-xl font-bold">Recent Calculations</h3>
          </div>
          {onViewAll && history.length > 0 && (
            <button 
              onClick={onViewAll}
              className="text-sm font-medium text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"
            >
              View All <ArrowRight size={16} />
            </button>
          )}
        </div>
        
        {recentHistory.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No recent calculations. Start typing an IP address to save history.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {recentHistory.map((item) => (
              <div 
                key={item.id} 
                onClick={() => {
                  loadHistoryItem(item);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white/40 dark:bg-gray-800/40 rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-500/50 transition-colors cursor-pointer group"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-medium text-gray-900 dark:text-white">{item.ip}</span>
                  <span className="text-xs font-bold px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-md text-gray-700 dark:text-gray-300 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">/{item.cidr}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
