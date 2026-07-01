import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { Card } from './Card';

interface ResultCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  isValid: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ label, value, icon, isValid }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!isValid) return;
    navigator.clipboard.writeText(value.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card 
      hoverEffect={isValid}
      className={!isValid ? 'opacity-50 grayscale pointer-events-none' : ''}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            {icon}
          </div>
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</span>
        </div>
        
        <button 
          onClick={handleCopy}
          disabled={!isValid}
          className="text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded p-1"
          aria-label={`Copy ${label}`}
          title={`Copy ${label}`}
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
        </button>
      </div>

      <div className="min-h-[2rem]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={value}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, y: -10 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate"
            title={value.toString()}
          >
            {value}
          </motion.div>
        </AnimatePresence>
      </div>
    </Card>
  );
};
