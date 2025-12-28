import React from 'react';
import { motion } from 'framer-motion';
import { Job } from '../types';
import { Clock, DollarSign, Users, Pin } from 'lucide-react';

interface HiringBoardProps {
  jobs: Job[];
}

const HiringBoard: React.FC<HiringBoardProps> = ({ jobs }) => {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 p-4">
      {jobs.map((job, index) => (
        <motion.div
          key={job.id}
          initial={{ opacity: 0, rotate: index % 2 === 0 ? -2 : 2 }}
          animate={{ opacity: 1, rotate: index % 2 === 0 ? -1 : 1 }}
          whileHover={{ scale: 1.02, rotate: 0 }}
          className="break-inside-avoid relative bg-white p-6 shadow-hard border-2 border-black"
        >
          {/* Pin Icon */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-black rounded-full flex items-center justify-center border-2 border-white shadow-md z-10">
             <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          </div>

          <div className="mt-2 border-b-2 border-dashed border-gray-300 pb-4 mb-4">
            <span className={`inline-block px-2 py-1 text-xs font-bold uppercase tracking-wider mb-2 border border-black
              ${job.type === 'Urgent Hire' ? 'bg-chilli text-white' : 
                job.type === 'Daily Wage' ? 'bg-turmeric text-black' : 'bg-indigo text-white'}`}>
              {job.type === 'Urgent Hire' ? '🚨 Jaldi Chahiye' : job.type}
            </span>
            <h3 className="text-2xl font-display text-black leading-none mb-1">{job.title}</h3>
            <span className="text-sm font-bold text-gray-500">at {job.vendorName}</span>
          </div>

          <p className="text-black font-body text-sm mb-6 leading-relaxed bg-yellow-50 p-2 border border-yellow-200">
            "{job.description}"
          </p>

          <div className="flex flex-col gap-2 text-sm font-bold text-black border-t-2 border-black pt-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600"><DollarSign className="w-4 h-4" /> Paghaar:</span>
              <span className="text-lg text-indigo">{job.wage}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600"><Clock className="w-4 h-4" /> Posted:</span>
              <span>{job.postedAt}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-600"><Users className="w-4 h-4" /> Line:</span>
              <span>{job.applicants} log</span>
            </div>
          </div>

          <button className="w-full mt-6 py-3 bg-black text-white font-display uppercase tracking-widest hover:bg-rani border-2 border-transparent hover:border-black transition-all shadow-hard-sm">
             Baat Karo (Apply)
          </button>
        </motion.div>
      ))}
    </div>
  );
};

export default HiringBoard;