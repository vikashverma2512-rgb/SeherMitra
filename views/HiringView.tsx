import React from 'react';
import { motion } from 'framer-motion';
import HiringBoard from '../components/HiringBoard';
import { Job } from '../types';

const MOCK_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Grill Master (Tandoor)',
    description: 'Raat ki shift ke liye tandoor wala chahiye. Experience zaroori hai.',
    wage: '₹500 / Night + Khana',
    type: 'Urgent Hire',
    vendorName: 'Burger Kingpins',
    postedAt: '2h ago',
    applicants: 12,
  },
  {
    id: 'j2',
    title: 'Subah ki Cutting',
    description: 'Sabzi katne ke liye helper. 6AM - 10AM shift.',
    wage: '₹300 / Shift',
    type: 'Part-time',
    vendorName: 'Taco Heat',
    postedAt: '5h ago',
    applicants: 4,
  },
  {
    id: 'j3',
    title: 'Parcha Baatna Hai',
    description: 'Station ke paas flyers baatne hain.',
    wage: '₹500 Flat',
    type: 'Daily Wage',
    vendorName: 'Smoothie Lab',
    postedAt: '1d ago',
    applicants: 28,
  },
    {
    id: 'j4',
    title: 'Galla Sambhalna Hai',
    description: 'Cashier aur hisaab-kitaab ke liye ladka/ladki chahiye.',
    wage: '₹12,000 / Month',
    type: 'Part-time',
    vendorName: 'Pasta Street',
    postedAt: '3h ago',
    applicants: 8,
  },
  {
    id: 'j5',
    title: 'Bartan Dhona (Night)',
    description: 'Kitchen saaf rakhna hai. Raat 10 se 2 baje tak.',
    wage: '₹400 / Night',
    type: 'Urgent Hire',
    vendorName: 'Late Night Bites',
    postedAt: '30m ago',
    applicants: 2,
  },
];

const HiringView: React.FC = () => {
  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center mb-16"
      >
        <span className="bg-indigo text-white px-3 py-1 font-bold tracking-widest uppercase text-xs mb-4 inline-block transform -rotate-2 shadow-hard-sm border border-black">
          Rozgaar Chowk
        </span>
        <h2 className="text-5xl md:text-7xl font-display text-black mb-6" style={{ textShadow: '4px 4px 0px #FFC000' }}>
          Kaam Dhoondo <br/> Ya Bande Dhoondo
        </h2>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium border-b-4 border-turmeric inline-block pb-1">
          Connect with local thelewales who need extra hands. <br/> No CV, bas Skill chahiye.
        </p>
      </motion.div>

      <HiringBoard jobs={MOCK_JOBS} />
    </div>
  );
};

export default HiringView;