import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <div className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pb-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            Next-Generation <br className="hidden sm:block" />
            <span className="text-gradient">IP Subnetting</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Design, visualize, and optimize your network architecture with our premium IPv4 and IPv6 calculator. Fast, accurate, and beautiful.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
