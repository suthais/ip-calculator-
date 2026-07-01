import React from 'react';
import { motion } from 'framer-motion';
import { useCalculatorStore } from '../store/useCalculatorStore';
import { 
  Network, Radio, ArrowRightCircle, ArrowLeftCircle, 
  Users, Layers, Hash, Binary, Tag, Shield, ShieldAlert
} from 'lucide-react';
import { ResultCard } from './ui/ResultCard';
import { fadeUpVariant } from '../utils/animations';

export const ResultsSection: React.FC = () => {
  const { result } = useCalculatorStore();

  const getPrivatePublicIcon = () => {
    if (!result.isValid) return <ShieldAlert size={20} />;
    return result.isPrivate ? <ShieldAlert size={20} /> : <Shield size={20} />;
  };

  const results = [
    { label: 'Network Address', value: result.networkAddress || '-', icon: <Network size={20} /> },
    { label: 'Broadcast Address', value: result.broadcastAddress || '-', icon: <Radio size={20} /> },
    { label: 'First Host', value: result.firstHost || '-', icon: <ArrowRightCircle size={20} /> },
    { label: 'Last Host', value: result.lastHost || '-', icon: <ArrowLeftCircle size={20} /> },
    { label: 'Total Hosts', value: result.isValid ? result.hostCount.toLocaleString() : '-', icon: <Users size={20} /> },
    { label: 'Subnet Mask', value: result.subnetMask || '-', icon: <Hash size={20} /> },
    { label: 'Wildcard Mask', value: result.wildcardMask || '-', icon: <Layers size={20} /> },
    { label: 'IP Binary', value: result.isValid ? result.ipBinary.join('.') : '-', icon: <Binary size={20} /> },
    { label: 'IP Class', value: result.isValid ? result.ipClass : '-', icon: <Tag size={20} /> },
    { label: 'Network Type', value: result.isValid ? (result.isPrivate ? 'Private' : 'Public') : '-', icon: getPrivatePublicIcon() },
  ];

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      animate="visible"
      custom={0.6}
      className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {results.map((item, index) => (
          <ResultCard 
            key={item.label}
            label={item.label}
            value={item.value}
            icon={item.icon}
            isValid={result.isValid}
          />
        ))}
      </div>
    </motion.div>
  );
};
