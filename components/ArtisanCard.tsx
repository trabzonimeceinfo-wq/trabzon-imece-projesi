


import React, { useState, useRef, useEffect } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link, useNavigate } from 'react-router-dom';
import { ArtisanProfile, OnayDurumu } from '../types';
import StarRating from './StarRating';
import { ShieldCheckIcon, ShieldAlertIcon } from '../constants';
import { useAuth } from './AuthContext';
import { useMessages } from '../context/MessageContext';
import { useFavorites } from '../context/FavoriteArtisanContext';

// Icons
const LocationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
  </svg>
);
const ContactIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v6a2 2 0 01-2 2H9.414a1 1 0 00-.707.293L4 17.586V13a2 2 0 01-2-2V5z" />
  </svg>
);

interface ArtisanCardProps {
  artisan: ArtisanProfile;
}

const ArtisanCard: React.FC<ArtisanCardProps> = ({ artisan }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { sendMessage } = useMessages();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageSentSuccess, setMessageSentSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const isFavorited = isFavorite(artisan.id);
  // FIX: Changed NodeJS.Timeout to ReturnType<typeof setTimeout> for browser compatibility.
  const autoCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (user) {
      setIsContactModalOpen(true);
    } else {
      navigate('/giris');
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorited) {
      removeFavorite(artisan.id);
    } else {
      addFavorite(artisan.id);
    }
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
    if (autoCloseTimer.current) {
      clearTimeout(autoCloseTimer.current);
    }
    // Delay resetting state to allow for fade-out animation
    setTimeout(() => {
      setMessage('');
      setMessageSentSuccess(false);
      setIsSubmitting(false);
      setError('');
    }, 300);
  };

  useEffect(() => {
    // Cleanup timer on component unmount
    return () => {
      if (autoCloseTimer.current) {
        clearTimeout(autoCloseTimer.current);
      }
    };
  }, []);

  const handleSendMessage = async () => {
    if (message.trim().length === 0 || !user) {
        setError('Lütfen bir mesaj yazın.');
        return;
    }
    if (message.length > 500) {
        setError('Mesaj 500 karakterden uzun olamaz.');
        return;
    }
    
    setIsSubmitting(true);
    setError('');
    try {
      await sendMessage({
        receiverId: artisan.kullanici_id,
        content: message,
      });
      setMessageSentSuccess(true);
      // Set a timer to auto-close the modal after success
      autoCloseTimer.current = setTimeout(() => {
        handleCloseModal();
      }, 2000);
    } catch (err) {
      setError('Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
      setIsSubmitting(false);
    }
  };

  const renderModal = () => {
    if (!isContactModalOpen) return null;
    
    const remainingChars = 500 - message.length;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={handleCloseModal}>
        <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in-down" onClick={e => e.stopPropagation()}>
          <button onClick={handleCloseModal} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl" aria-label="Kapat">&times;</button>
          
          {messageSentSuccess ? (
            <div className="text-center py-8">
              <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="text-xl font-bold mt-4 text-gray-800">Mesajınız Gönderildi!</h2>
              <p className="text-gray-600 mt-2">{artisan.ad_soyad} en kısa sürede size dönüş yapacaktır. Bu pencere 2 saniye içinde kapanacak.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-4">
                  <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                      <h2 className="text-xl font-bold text-gray-800">İletişime Geç</h2>
                      <p className="text-gray-500">{artisan.ad_soyad}</p>
                  </div>
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="İşinizin detaylarını ve sormak istediklerinizi buraya yazın..."
                className="w-full h-32 p-3 border rounded-md focus:outline-none focus:ring-2 border-gray-300 focus:ring-primary"
                maxLength={500}
              ></textarea>
              <div className="text-right text-sm text-gray-500 mt-1">
                  Kalan karakter: <span className={remainingChars < 20 ? 'text-red-500 font-bold' : 'text-gray-500'}>{remainingChars}</span>
              </div>
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              <div className="flex justify-end gap-4 mt-6">
                <button onClick={handleCloseModal} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300 font-semibold transition-colors">İptal</button>
                <button onClick={handleSendMessage} disabled={isSubmitting} className="bg-primary text-white px-6 py-2 rounded-md hover:bg-blue-800 font-semibold transition-colors disabled:bg-gray-400">
                  {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {renderModal()}
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-slate-100 group">
        <Link to={`/usta/${artisan.id}`} className="block">
          <div className="relative">
            <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-full h-48 object-cover rounded-t-lg" />
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded-full text-xs font-bold">
              <StarRating rating={artisan.puan} />
              <span className="ml-1">{artisan.puan.toFixed(1)}</span>
            </div>
             {user && (
                <button
                onClick={handleFavoriteClick}
                className={`absolute top-2 left-2 p-2 bg-white/70 rounded-full hover:bg-white backdrop-blur-sm transition-all duration-300 transform hover:scale-110 ${isFavorited ? 'text-red-500' : 'text-slate-500'}`}
                aria-label={isFavorited ? 'Favorilerden kaldır' : 'Favorilere ekle'}
                >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                </button>
            )}
          </div>
          <div className="p-4 flex-grow flex flex-col">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors truncate">{artisan.ad_soyad}</h3>
              {/* FIX: Replaced invalid 'title' prop on component with a wrapper span that has a valid HTML title attribute for tooltip functionality. */}
              {artisan.isVerified ? 
                  <span title="Doğrulanmış Usta" className="flex-shrink-0">
                    <ShieldCheckIcon className="h-5 w-5 text-green-500"/>
                  </span> : 
                  <span title="Doğrulanmamış Usta" className="flex-shrink-0">
                    <ShieldAlertIcon className="h-5 w-5 text-slate-400"/>
                  </span>
              }
            </div>
            <p className="text-sm text-secondary font-medium">{artisan.ana_kategori}</p>
            <div className="mt-2 flex items-center text-xs text-slate-500">
              <LocationIcon className="h-4 w-4 mr-1 flex-shrink-0"/>
              <span className="truncate">{artisan.hizmet_verilen_ilceler.join(', ')}</span>
            </div>
            <p className="text-sm text-slate-600 mt-3 line-clamp-2 flex-grow">{artisan.hakkinda_metni}</p>
          </div>
        </Link>
        <div className="p-4 border-t mt-auto">
          <button
            onClick={handleContactClick}
            disabled={artisan.onay_durumu !== OnayDurumu.Onaylandi}
            className="w-full bg-primary-light text-primary font-bold py-2 px-4 rounded-md hover:bg-blue-200 transition-colors duration-300 flex items-center justify-center gap-2 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed"
            title={artisan.onay_durumu !== OnayDurumu.Onaylandi ? 'Sadece onaylı ustalarla iletişime geçilebilir' : 'Ustayla iletişime geç'}
          >
            <ContactIcon className="h-5 w-5" />
            <span>İletişime Geç</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ArtisanCard;