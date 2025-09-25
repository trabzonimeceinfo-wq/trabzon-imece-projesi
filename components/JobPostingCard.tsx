

import React from 'react';
import { JobPosting } from '../types';
import { CATEGORIES } from '../constants';
import { useBid } from '../context/BidContext';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link } from 'react-router-dom';

interface JobPostingCardProps {
  posting: JobPosting;
  onQuickView: (posting: JobPosting) => void;
}

const JobPostingCard: React.FC<JobPostingCardProps> = ({ posting, onQuickView }) => {
  const { bids } = useBid();
  const categoryDetails = CATEGORIES.find(cat => cat.name === posting.kategori);

  const offerCount = bids.filter(b => b.jobPostingId === posting.id).length;

  const handleQuickViewClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(posting);
  };

  return (
    <Link to={`/is-ilani/${posting.id}`} className="bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col border border-slate-200 group">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start">
            <div className="flex-1">
                <p className="text-sm text-secondary font-semibold">{posting.kategori}</p>
                <h3 className="text-xl font-bold text-slate-800 mt-1 group-hover:text-primary transition-colors">
                   {posting.baslik}
                </h3>
            </div>
            {categoryDetails && (
                 <div className="bg-primary-light p-3 rounded-full ml-4">
                    <categoryDetails.icon className="h-6 w-6 text-primary" />
                </div>
            )}
        </div>
        
        <div className="flex items-center text-sm text-slate-500 mt-3 space-x-4">
            <div className="flex items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                <span>{posting.ilce}</span>
            </div>
             <div className="flex items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                <span>{posting.musteri_adi}</span>
            </div>
        </div>

        <p className="text-slate-600 mt-4 line-clamp-3">
          {posting.aciklama}
        </p>
      </div>
      <div className="p-4 bg-slate-50/70 flex justify-between items-center border-t group-hover:bg-primary-light transition-colors">
        <div className="text-sm text-slate-600 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v2a1 1 0 01-1 1h-1.172a3 3 0 00-2.12.879l-4.415 4.414A2 2 0 016.172 15H4a2 2 0 01-2-2V6a1 1 0 011-1h3a1 1 0 001-1V3.5z" /></svg>
            <span className="font-medium">{offerCount} Teklif</span>
        </div>
        <button 
            onClick={handleQuickViewClick}
            className="text-primary font-semibold group-hover:text-secondary transition-colors duration-300 text-sm z-10 relative bg-transparent p-1 -m-1"
            aria-label={`Hızlı Bakış: ${posting.baslik}`}
        >
          Hızlı Bakış
        </button>
      </div>
    </Link>
  );
};

export default JobPostingCard;