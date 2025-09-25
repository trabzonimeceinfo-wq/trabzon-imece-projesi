


import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useArtisan } from '../context/ArtisanContext';
import { useReview } from '../context/ReviewContext';
import { OnayDurumu, Review } from '../types';
import StarRating from '../components/StarRating';
import { useAuth } from '../components/AuthContext';
import { useMessages } from '../context/MessageContext';
import { ShieldCheckIcon, ShieldAlertIcon } from '../constants';
import { useFavorites } from '../context/FavoriteArtisanContext';

const ArtisanDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { sendMessage } = useMessages();
  const { artisans } = useArtisan();
  const { getReviewsForArtisan } = useReview();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const artisan = artisans.find(a => a.id === id);
  
  const reviews = useMemo(() => {
    if (!artisan) return [];
    return getReviewsForArtisan(artisan.id)
      .sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime());
  }, [artisan, getReviewsForArtisan]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [messageError, setMessageError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [galleryState, setGalleryState] = useState<{ isOpen: boolean; currentIndex: number | null }>({
    isOpen: false,
    currentIndex: null,
  });
  
  const handleContact = () => {
    if (user) {
        setIsModalOpen(true);
    } else {
        navigate('/giris');
    }
  };

  useEffect(() => {
    if (artisan && searchParams.get('contact') === 'true') {
        if (artisan.onay_durumu === OnayDurumu.Onaylandi) {
            handleContact();
        }
    }
  }, [artisan, searchParams]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
      e.preventDefault();
      if (message.trim() === '') {
          setMessageError('Lütfen göndermek için bir mesaj yazın.');
          textareaRef.current?.focus();
          return;
      }
      setMessageError('');
      
      if (user && artisan) {
        try {
            await sendMessage({
                receiverId: artisan.kullanici_id,
                content: message,
            });
            setMessageSent(true);
        } catch (error) {
            setMessageError('Mesaj gönderilirken bir hata oluştu.');
        }
      }
  }

  const handleCloseModal = () => {
      setIsModalOpen(false);
      setTimeout(() => {
          setMessage('');
          setMessageSent(false);
          setMessageError('');
      }, 300);
  }

  const handleOpenGalleryModal = (index: number) => {
    setGalleryState({ isOpen: true, currentIndex: index });
  };

  const handleCloseGalleryModal = () => {
    setGalleryState({ isOpen: false, currentIndex: null });
  };

  const handleNextImage = useCallback(() => {
    if (galleryState.currentIndex === null || !artisan || artisan.galeri.length === 0) return;
    const nextIndex = (galleryState.currentIndex + 1) % artisan.galeri.length;
    setGalleryState(prev => ({ ...prev, currentIndex: nextIndex }));
  }, [galleryState.currentIndex, artisan]);

  const handlePrevImage = useCallback(() => {
    if (galleryState.currentIndex === null || !artisan || artisan.galeri.length === 0) return;
    const prevIndex = (galleryState.currentIndex - 1 + artisan.galeri.length) % artisan.galeri.length;
    setGalleryState(prev => ({ ...prev, currentIndex: prevIndex }));
  }, [galleryState.currentIndex, artisan]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (galleryState.isOpen) {
            if (e.key === 'ArrowRight') {
                handleNextImage();
            } else if (e.key === 'ArrowLeft') {
                handlePrevImage();
            } else if (e.key === 'Escape') {
                handleCloseGalleryModal();
            }
        }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
        window.removeEventListener('keydown', handleKeyDown);
    };
  }, [galleryState.isOpen, handleNextImage, handlePrevImage]);
  
  if (!artisan) {
    return <div className="text-center py-20">Usta bulunamadı veya yükleniyor...</div>;
  }
  
  const isFavorited = isFavorite(artisan.id);

  const handleFavoriteToggle = () => {
    if (isFavorited) {
      removeFavorite(artisan.id);
    } else {
      addFavorite(artisan.id);
    }
  };

  const renderModal = () => {
    if (!isModalOpen) return null;

    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" 
        aria-modal="true" 
        role="dialog"
        onClick={handleCloseModal}
      >
        <div 
            className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in-down"
            onClick={e => e.stopPropagation()}
        >
          <button onClick={handleCloseModal} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl" aria-label="Kapat">&times;</button>
          
          {!messageSent ? (
            <>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800">Usta'ya Mesaj Gönder: <span className="text-primary">{artisan.ad_soyad}</span></h2>
              <form onSubmit={handleSendMessage} noValidate>
                <label htmlFor="message-textarea" className="sr-only">Mesajınız</label>
                <textarea
                  ref={textareaRef}
                  id="message-textarea"
                  value={message}
                  onChange={(e) => {
                      setMessage(e.target.value);
                      if (messageError) setMessageError('');
                  }}
                  placeholder="İşinizin detaylarını ve sormak istediklerinizi buraya yazın..."
                  className={`w-full h-40 p-3 border rounded-md focus:outline-none focus:ring-2 ${messageError ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
                  required
                  aria-required="true"
                  aria-invalid={!!messageError}
                ></textarea>
                {messageError && <p className="text-red-500 text-sm mt-1" role="alert">{messageError}</p>}
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-6">
                  <button type="button" onClick={handleCloseModal} className="w-full sm:w-auto bg-gray-200 text-gray-800 px-6 py-3 sm:py-2 rounded-md hover:bg-gray-300 font-semibold transition-colors">
                    İptal
                  </button>
                  <button type="submit" className="w-full sm:w-auto bg-primary text-white px-6 py-3 sm:py-2 rounded-md hover:bg-blue-800 font-semibold transition-colors">
                    Gönder
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
               <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
              <h2 className="text-xl sm:text-2xl font-bold mt-4 text-gray-800">Mesajınız Başarıyla İletildi!</h2>
              <p className="text-gray-600 mt-2">{artisan.ad_soyad} en kısa sürede size dönüş yapacaktır.</p>
              <button onClick={handleCloseModal} className="mt-6 bg-primary text-white font-bold py-2 px-8 rounded-md hover:bg-blue-800 transition-colors">
                Kapat
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };
  
  const renderGalleryModal = () => {
    if (!galleryState.isOpen || galleryState.currentIndex === null) return null;
    const currentImage = artisan.galeri[galleryState.currentIndex];

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 z-[60] flex justify-center items-center p-4 animate-fade-in-down"
            onClick={handleCloseGalleryModal}
            role="dialog"
            aria-modal="true"
            aria-label="Resim Görüntüleyici"
        >
            <div className="relative max-w-4xl max-h-[90vh] w-full flex justify-center items-center" onClick={e => e.stopPropagation()}>
                {/* Image */}
                <img src={currentImage} alt={`Çalışma ${galleryState.currentIndex + 1}`} className="w-auto h-auto max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
                
                {/* Close Button */}
                <button 
                    onClick={handleCloseGalleryModal} 
                    className="absolute -top-3 -right-3 sm:top-2 sm:right-2 bg-white text-gray-800 rounded-full h-10 w-10 flex items-center justify-center text-3xl font-bold hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white" 
                    aria-label="Kapat"
                >
                    &times;
                </button>

                {/* Previous Button */}
                {artisan.galeri.length > 1 && (
                    <button 
                        onClick={handlePrevImage}
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white/80 text-gray-800 rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold transform hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white" 
                        aria-label="Önceki Resim"
                    >
                        &#8249;
                    </button>
                )}

                 {/* Next Button */}
                 {artisan.galeri.length > 1 && (
                    <button 
                        onClick={handleNextImage}
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white/80 text-gray-800 rounded-full h-12 w-12 flex items-center justify-center text-3xl font-bold transform hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white" 
                        aria-label="Sonraki Resim"
                    >
                        &#8250;
                    </button>
                 )}
                 
                 {/* Counter */}
                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm font-semibold px-3 py-1 rounded-full">
                    {galleryState.currentIndex + 1} / {artisan.galeri.length}
                 </div>
            </div>
        </div>
    );
  };

  const renderStatusBanner = () => {
    switch (artisan.onay_durumu) {
      case OnayDurumu.Beklemede:
        return (
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-8 rounded-md shadow-md" role="alert">
            <p className="font-bold">Onay Bekliyor</p>
            <p>Bu usta profili şu anda yöneticilerimiz tarafından incelenmektedir ve henüz platformumuzda aktif değildir.</p>
          </div>
        );
      case OnayDurumu.Reddedildi:
        return (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-800 p-4 mb-8 rounded-md shadow-md" role="alert">
            <p className="font-bold">Başvuru Reddedildi</p>
            <p>Bu ustanın başvurusu platform kriterlerimizi karşılamadığı için reddedilmiştir.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {renderModal()}
      {renderGalleryModal()}
      {renderStatusBanner()}

      {/* Header */}
      <div className="bg-white p-8 rounded-lg shadow-lg mb-8 flex flex-col md:flex-row items-center gap-8">
        <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-40 h-40 rounded-full object-cover border-4 border-primary" />
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-3">
             <h1 className="text-4xl font-bold text-gray-800">{artisan.ad_soyad}</h1>
             {artisan.isVerified ? (
                <div className="flex items-center gap-1 bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-sm">
                    <ShieldCheckIcon className="h-5 w-5" />
                    <span>Doğrulanmış Usta</span>
                </div>
             ) : (
                 <div className="flex items-center gap-1 bg-slate-100 text-slate-700 font-semibold px-3 py-1 rounded-full text-sm">
                    <ShieldAlertIcon className="h-5 w-5" />
                    <span>Doğrulanmamış Usta</span>
                </div>
             )}
          </div>
          <p className="text-xl text-secondary font-semibold mt-1">{artisan.ana_kategori}</p>
          <div className="flex items-center justify-center md:justify-start mt-2">
            <StarRating rating={artisan.puan} />
            <span className="text-gray-600 ml-2">({reviews.length} yorum)</span>
          </div>
          <div className="mt-6 flex flex-col md:flex-row gap-4">
             <button 
                onClick={handleContact} 
                className="bg-primary text-white px-8 py-3 rounded-md hover:bg-blue-800 font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={artisan.onay_durumu !== OnayDurumu.Onaylandi}
                aria-disabled={artisan.onay_durumu !== OnayDurumu.Onaylandi}
                title={artisan.onay_durumu !== OnayDurumu.Onaylandi ? 'Sadece onaylı ustalarla iletişime geçilebilir' : 'Ustaya mesaj gönder'}
              >
              İletişime Geç
            </button>
            {user && (
                <button 
                onClick={handleFavoriteToggle}
                className={`flex items-center justify-center gap-2 px-8 py-3 rounded-md font-semibold transition-colors ${
                    isFavorited 
                    ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
                >
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isFavorited ? 'text-red-500' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                {isFavorited ? 'Favorilerden Kaldır' : 'Favorilere Ekle'}
                </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Hakkında</h2>
            <p className="text-gray-700 leading-relaxed">{artisan.hakkinda_metni}</p>
          </div>

          {/* Service Details Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Hizmet Detayları</h2>
            <p className="text-gray-700 leading-relaxed">{artisan.hizmet_detaylari}</p>
          </div>
          
          {/* Gallery Section */}
           <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Çalışma Galerisi</h2>
             {artisan.galeri.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {artisan.galeri.map((img, index) => (
                    <button 
                      key={index} 
                      onClick={() => handleOpenGalleryModal(index)} 
                      className="block w-full h-40 rounded-md overflow-hidden group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                      aria-label={`Çalışma fotoğrafı ${index + 1}'i büyüt`}
                    >
                      <img 
                          src={img} 
                          alt={`Çalışma ${index + 1}`} 
                          className="w-full h-full object-cover rounded-md shadow-sm group-hover:opacity-80 group-hover:scale-110 transition-all duration-300"
                      />
                    </button>
                ))}
                </div>
            ) : (
                <p className="text-gray-500">Bu usta henüz çalışma fotoğrafı eklememiş.</p>
            )}
          </div>
          
          {/* Reviews Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Müşteri Yorumları ({reviews.length})</h2>
            <div className="space-y-6">
              {reviews.length > 0 ? reviews.map(review => (
                <div key={review.id} className="border-b pb-4 last:border-b-0">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-gray-800">{review.musteri_adi}</h4>
                    <span className="text-sm text-gray-500">{new Date(review.tarih).toLocaleDateString('tr-TR')}</span>
                  </div>
                  <div className="my-2">
                    <StarRating rating={review.puan} />
                  </div>
                  <p className="text-gray-600">{review.yorum_metni}</p>
                </div>
              )) : (
                 <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">İlk Yorumu Siz Yapın!</h3>
                    <p className="mt-1 text-sm text-gray-500">Bu usta için henüz bir değerlendirme yapılmadı.</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <aside className="lg:col-span-1 h-fit space-y-8">
           <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Hizmetler</h2>
            <ul className="space-y-3">
              {artisan.alt_uzmanliklar.map((service, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Hizmet Verdiği İlçeler</h2>
            <ul className="space-y-3">
              {artisan.hizmet_verilen_ilceler.map((district, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {district}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ArtisanDetailPage;