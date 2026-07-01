import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8" aria-busy="true" aria-label="Loading content">
      {/* Hero Skeleton */}
      <div className="flex flex-col items-center space-y-4 mb-12">
        <div className="h-12 w-3/4 max-w-md bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"></div>
        <div className="h-4 w-1/2 max-w-sm bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse"></div>
      </div>
      
      {/* Input Card Skeleton */}
      <div className="h-48 w-full max-w-3xl mx-auto bg-gray-200/50 dark:bg-gray-800/50 rounded-3xl animate-pulse"></div>
      
      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-28 w-full bg-gray-200/50 dark:bg-gray-800/50 rounded-2xl animate-pulse"></div>
        ))}
      </div>
    </div>
  );
};
