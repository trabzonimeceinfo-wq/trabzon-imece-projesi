
import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { JobPosting, UserRole, User } from '../types';
import { CATEGORIES } from '../constants';
import { useAuth } from './AuthContext';

interface JobDetailsModalProps {
  posting: JobPosting | null;
  onClose: () => void;
  // FIX: Changed postingId type from number to string to match data model.
  onBid: (postingId: string) => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ posting, onClose, onBid }) => {
  const { user, getUserById } = useAuth();
  const isArtisan = user?.rol === UserRole.Artisan;
  const [poster, setPoster] = useState<User | null>(null);

  useEffect(() => {
    if (posting) {
      getUserById(posting.musteri_id).then(setPoster);
    } else {
      setPoster(null);
    }
  }, [posting, getUserById]);

  const categoryDetails = useMemo(() => {
    if (!posting) return null;
    return CATEGORIES.find(cat => cat.name === posting.kategori);
  }, [posting]);

  if (!posting) {
    return null;
  }
  
  const hasAlreadyBid = false; // Simplified for this component, full logic is on detail page.

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300 animate-fade-in-down"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-details-title"
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-6 border-b flex justify-between items-start bg-slate-50">
          <div>
            <p className="text-secondary font-semibold">{posting.kategori}</p>
            <h2 id="job-details-title" className="text-2xl font-bold text-slate-800 mt-1">{posting.baslik}</h2>
            <div className="flex items-center text-sm text-slate-500 mt-3 space-x-4">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                <span>{posting.ilce}</span>
              </div>
              {poster && (
                <div className="flex items-center">
                  <img src={poster.profil_foto} alt={poster.ad_soyad} className="w-5 h-5 rounded-full mr-1.5 object-cover" />
                  <span>{poster.ad_soyad}</span>
                </div>
              )}
            </div>
          </div>
          {categoryDetails && (
            <div className="bg-primary-light p-4 rounded-full ml-4 hidden sm:block flex-shrink-0">
              <categoryDetails.icon className="h-8 w-8 text-primary" />
            </div>
          )}
        </header>

        <main className="p-6 overflow-y-auto flex-grow">
          <h3 className="text-lg font-bold mb-3 text-slate-700">İş Açıklaması</h3>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{posting.aciklama}</p>
        </main>

        <footer className="p-6 border-t bg-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link
            to={`/is-ilani/${posting.id}`}
            className="text-primary font-semibold hover:underline text-sm"
          >
            Tüm Detayları Gör ve Teklifleri İncele →
          </Link>
          <div className="flex items-center gap-4">
             <button
              onClick={onClose}
              className="bg-slate-200 text-slate-800 px-6 py-2 rounded-lg hover:bg-slate-300 font-semibold transition-colors"
            >
              Kapat
            </button>
            {isArtisan && posting.durum === 'aktif' && (
              <button
                // FIX: posting.id is a string, which now matches the onBid prop type.
                onClick={() => onBid(posting.id)}
                disabled={hasAlreadyBid}
                className="bg-accent text-white font-bold px-8 py-2 rounded-lg hover:bg-orange-600 transition-all shadow disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {hasAlreadyBid ? 'Teklif Verildi' : 'Teklif Ver'}
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
};

export default JobDetailsModal;
