import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCalculatorStore } from '../store/useCalculatorStore';
import { Search, Trash2, ArrowLeft, RotateCcw, Calendar, Trash } from 'lucide-react';
import { Button } from './ui/Button';

export const HistoryPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { history, deleteHistoryItem, clearHistory, loadHistoryItem } = useCalculatorStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const filteredAndSortedHistory = useMemo(() => {
    let result = history;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.ip.toLowerCase().includes(q) || 
        item.networkAddress.toLowerCase().includes(q)
      );
    }

    result = [...result].sort((a, b) => {
      return sortOrder === 'desc' 
        ? b.timestamp - a.timestamp 
        : a.timestamp - b.timestamp;
    });

    return result;
  }, [history, searchQuery, sortOrder]);

  const handleReuse = (item: any) => {
    loadHistoryItem(item);
    onBack();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
            aria-label="Go back to calculator"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Calculation History</h2>
        </div>
        
        {history.length > 0 && (
          <Button 
            onClick={clearHistory}
            variant="danger"
            icon={<Trash size={16} />}
            aria-label="Clear all history"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Controls */}
      <div className="glass-panel p-4 rounded-2xl mb-8 flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="glass-card block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white/50 dark:bg-gray-900/50 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition-all"
            placeholder="Search by IP or Network address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <button
          onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
          className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors"
        >
          <Calendar size={16} />
          Sort Date: {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
        </button>
      </div>

      {/* List */}
      {history.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-3xl">
          <Calendar size={48} className="mx-auto text-gray-400 mb-4 opacity-50" />
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No History Yet</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Calculations will be automatically saved here as you use the calculator.
          </p>
          <button 
            onClick={onBack}
            className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-medium transition-colors"
          >
            Go Calculate
          </button>
        </div>
      ) : filteredAndSortedHistory.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No results found for "{searchQuery}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedHistory.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                whileHover={{ y: -5 }}
                key={item.id}
                className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:shadow-lg transition-shadow border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-500/30 dark:hover:border-blue-500/30"
              >
                {/* Subtle left border accent */}
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-premium opacity-50"></div>
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white tracking-tight">{item.ip}</span>
                      <span className="text-sm font-bold px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md">
                        /{item.cidr}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mb-6 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Network:</span>
                    <span className="font-medium text-gray-900 dark:text-gray-200">{item.networkAddress}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button
                    onClick={() => deleteHistoryItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-red-500 focus:outline-none"
                    aria-label={`Delete history for ${item.ip}`}
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                  
                  <Button
                    onClick={() => handleReuse(item)}
                    variant="ghost"
                    icon={<RotateCcw size={16} />}
                    className="hover:bg-blue-500 hover:text-white group-hover:bg-blue-500 group-hover:text-white"
                  >
                    Reuse
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
