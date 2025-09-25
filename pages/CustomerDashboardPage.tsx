

import React, { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import { useArtisan } from '../context/ArtisanContext';
import { Link } from 'react-router-dom';
import { useBid } from '../context/BidContext';
import { useJobPosting } from '../context/JobPostingContext';
import { useMessages } from '../context/MessageContext';
import { useReview } from '../context/ReviewContext';
import StarRating from '../components/StarRating';
import { Bid, JobPosting, ArtisanProfile } from '../types';
import { uploadFile } from '../utils/storage';
import NotificationPermissionBanner from '../components/NotificationPermissionBanner';
import { useFavorites } from '../context/FavoriteArtisanContext';
import ArtisanCard from '../components/ArtisanCard';

type Tab = 'ilanlarim' | 'mesajlarim' | 'favorilerim' | 'yorumlarim' | 'profilim';

const CustomerDashboardPage: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const { artisans } = useArtisan();
  const { bids, acceptBid, rejectBid } = useBid();
  const { jobPostings } = useJobPosting();
  const { unreadCount } = useMessages();
  const { reviews, addReview, hasUserReviewedJob } = useReview();
  const { favoriteIds } = useFavorites();
  const [activeTab, setActiveTab] = useState<Tab>('ilanlarim');
  const [quickViewPosting, setQuickViewPosting] = useState<JobPosting | null>(null);

  const [confirmationModal, setConfirmationModal] = useState<{ isOpen: boolean; type: 'accept' | 'reject'; bid: Bid | null, posting: JobPosting | null }>({ isOpen: false, type: 'accept', bid: null, posting: null });
  
  const [reviewModal, setReviewModal] = useState<{ isOpen: boolean; posting: JobPosting | null; artisan: ArtisanProfile | null }>({ isOpen: false, posting: null, artisan: null });
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const [notification, setNotification] = useState('');

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const getJobStatus = (posting: JobPosting, postingBids: Bid[]) => {
      const acceptedBid = postingBids.find(b => b.jobPostingId === posting.id && b.status === 'onaylandı');
      if (acceptedBid) {
          return { text: 'Usta Atandı', color: 'bg-blue-100 text-blue-800' };
      }
      if (postingBids.length > 0) {
          return { text: 'Teklifler Var', color: 'bg-green-100 text-green-800' };
      }
      return { text: 'Teklif Bekliyor', color: 'bg-yellow-100 text-yellow-800' };
  };

  const myJobPostings = useMemo(() => {
    if (!user) return [];
    return jobPostings
      .filter(p => p.musteri_id === user.id)
      .sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime());
  }, [user, jobPostings]);

  const favoriteArtisans = useMemo(() => {
    return artisans.filter(a => favoriteIds.includes(a.id));
  }, [artisans, favoriteIds]);

  const newBidsCount = useMemo(() => {
      if (!user) return 0;
      const myActivePostingIds = myJobPostings
          .filter(p => !bids.some(b => b.jobPostingId === p.id && b.status === 'onaylandı'))
          .map(p => p.id);

      return bids.filter(
          b => myActivePostingIds.includes(b.jobPostingId) && b.status === 'beklemede'
      ).length;
  }, [user, bids, myJobPostings]);
  
  const handleConfirmation = async () => {
      const { bid, type, posting } = confirmationModal;
      if (!bid || !posting) return;

      if (type === 'accept') {
          await acceptBid(bid, posting);
          setNotification('Teklif başarıyla onaylandı!');
      } else {
          await rejectBid(bid, posting);
          setNotification('Teklif reddedildi.');
      }
      setConfirmationModal({ isOpen: false, type: 'accept', bid: null, posting: null });
      setQuickViewPosting(null); // Close modal on action
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const { posting, artisan } = reviewModal;
      if (reviewRating === 0 || !reviewText.trim() || !posting || !artisan || !user) return;
      
      await addReview({
          usta_id: artisan.id,
          musteri_id: user.id,
          musteri_adi: user.ad_soyad,
          jobPostingId: posting.id,
          puan: reviewRating,
          yorum_metni: reviewText,
      });

      setNotification('Değerlendirmeniz için teşekkür ederiz!');
      setReviewModal({ isOpen: false, posting: null, artisan: null });
      setReviewRating(0);
      setReviewText('');
  };


  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [profileData, setProfileData] = useState({
      ad_soyad: user?.ad_soyad || '',
      telefon: user?.telefon || '',
  });
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(user?.profil_foto || null);
  const [profileErrors, setProfileErrors] = useState({ ad_soyad: '', telefon: '' });

  useEffect(() => {
    if (user) {
        setProfileData({ ad_soyad: user.ad_soyad, telefon: user.telefon });
        setPhotoPreview(user.profil_foto || null);
    }
  }, [user]);

  useEffect(() => {
    return () => {
        if (photoPreview && photoPreview.startsWith('blob:')) {
            URL.revokeObjectURL(photoPreview);
        }
    };
  }, [photoPreview]);

  const myReviews = reviews.filter(r => r.musteri_id === user?.id);
  
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const allowedTypes = ['image/jpeg', 'image/png'];
        const maxSize = 2 * 1024 * 1024; // 2MB
        if (!allowedTypes.includes(file.type) || file.size > maxSize) {
            alert('Geçersiz dosya. Lütfen 2MB\'den küçük bir JPG veya PNG dosyası seçin.');
            return;
        }
        setProfilePhoto(file);
        setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const validateProfile = () => {
      const newErrors = { ad_soyad: '', telefon: ''};
      let isValid = true;

      if (!profileData.ad_soyad.trim()) {
          newErrors.ad_soyad = 'Ad Soyad zorunludur.';
          isValid = false;
      }
      if (!profileData.telefon) {
          newErrors.telefon = 'Telefon numarası zorunludur.';
          isValid = false;
      } else if (!/^5[0-9]{9}$/.test(profileData.telefon)) {
          newErrors.telefon = 'Geçersiz telefon numarası (Örn: 5321234567).';
          isValid = false;
      }

      setProfileErrors(newErrors);
      return isValid;
  }

  const handleProfileUpdate = async () => {
      if (!validateProfile() || !user) return;
      
      setIsUpdating(true);
      try {
          let photoURL = user.profil_foto || '';
          if (profilePhoto) {
              photoURL = await uploadFile(profilePhoto, 'customer_profiles');
          }
          await updateUserProfile({
              ...profileData,
              profil_foto: photoURL,
          });
          setNotification('Profil başarıyla güncellendi!');
          setIsEditing(false);
          setProfilePhoto(null);
      } catch (error) {
          alert('Profil güncellenirken bir hata oluştu.');
          console.error(error);
      } finally {
          setIsUpdating(false);
      }
  };

  const renderQuickViewModal = () => {
    if (!quickViewPosting) return null;

    const postingBids = bids.filter(b => b.jobPostingId === quickViewPosting.id).sort((a, b) => b.amount - a.amount);
    const status = getJobStatus(quickViewPosting, postingBids);
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in-down" onClick={() => setQuickViewPosting(null)} role="dialog" aria-modal="true">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
          <header className="p-6 border-b flex justify-between items-start bg-slate-50">
            <div>
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${status.color}`}>{status.text}</span>
              <h2 className="text-2xl font-bold text-slate-800 mt-2">{quickViewPosting.baslik}</h2>
              <p className="text-slate-500 text-sm mt-1">{quickViewPosting.kategori} - {quickViewPosting.ilce}</p>
            </div>
            <button onClick={() => setQuickViewPosting(null)} className="text-slate-400 hover:text-slate-800 text-3xl font-light" aria-label="Kapat">&times;</button>
          </header>

          <main className="p-6 overflow-y-auto space-y-6 flex-grow">
            <div>
              <h3 className="text-lg font-bold text-slate-700 mb-2">İş Açıklaması</h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{quickViewPosting.aciklama}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-700 mb-3">Gelen Teklifler ({postingBids.length})</h3>
              <div className="space-y-4">
                {postingBids.length > 0 ? (
                  postingBids.map(bid => {
                    const artisan = artisans.find(a => a.kullanici_id === bid.artisanId);
                    if (!artisan) return null;
                    
                    const isAccepted = bid.status === 'onaylandı';
                    const isRejected = bid.status === 'reddedildi';

                    return (
                      <div key={bid.id} className={`border rounded-lg p-3 flex flex-col sm:flex-row justify-between sm:items-start gap-3 transition-all ${isAccepted ? 'bg-green-50 border-green-200' : isRejected ? 'bg-red-50 border-red-200' : 'bg-white'}`}>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-10 h-10 rounded-full object-cover"/>
                            <div>
                              <Link to={`/usta/${artisan.id}`} className="font-bold text-primary hover:underline text-sm">{artisan.ad_soyad}</Link>
                              <div className="flex items-center text-xs text-gray-500"><StarRating rating={artisan.puan} /></div>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">{bid.message}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2 w-full sm:w-auto flex-shrink-0">
                          <p className="font-bold text-lg">{bid.amount.toLocaleString('tr-TR')} TL</p>
                          {status.text !== 'Usta Atandı' && bid.status === 'beklemede' && (
                            <div className="flex gap-2">
                              <button onClick={() => setConfirmationModal({isOpen: true, type: 'accept', bid, posting: quickViewPosting})} className="bg-green-500 text-white font-bold px-3 py-1 rounded-md hover:bg-green-600 text-xs">Onayla</button>
                              <button onClick={() => setConfirmationModal({isOpen: true, type: 'reject', bid, posting: quickViewPosting})} className="bg-red-500 text-white font-bold px-3 py-1 rounded-md hover:bg-red-600 text-xs">Reddet</button>
                            </div>
                          )}
                          {isAccepted && <div className="text-xs font-bold text-green-700 bg-green-200 px-2 py-0.5 rounded-full">Onaylandı</div>}
                          {isRejected && <div className="text-xs font-bold text-red-700 bg-red-200 px-2 py-0.5 rounded-full">Reddedildi</div>}
                        </div>
                      </div>
                    );
                  })
                ) : <p className="text-center text-slate-500 py-4">Henüz teklif yok.</p>}
              </div>
            </div>
          </main>
          <footer className="p-4 border-t bg-slate-50 flex justify-end">
            <button onClick={() => setQuickViewPosting(null)} className="bg-slate-200 text-slate-800 px-6 py-2 rounded-lg hover:bg-slate-300 font-semibold transition-colors">Kapat</button>
          </footer>
        </div>
      </div>
    );
  };


  const renderContent = () => {
    switch (activeTab) {
      case 'ilanlarim':
        return (
          <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">İş İlanlarım</h3>
                <Link to="/ilan-ver" className="bg-accent text-white font-bold px-4 py-2 rounded-md hover:bg-orange-600 transition-colors">
                    Yeni İş İlanı Ver
                </Link>
            </div>
            <div className="space-y-4">
              {myJobPostings.length > 0 ? myJobPostings.map(post => {
                  const postingBids = bids.filter(b => b.jobPostingId === post.id);
                  const status = getJobStatus(post, postingBids);
                  const acceptedBid = postingBids.find(b => b.status === 'onaylandı');
                  const acceptedArtisan = acceptedBid ? artisans.find(a => a.kullanici_id === acceptedBid.artisanId) : null;
                  const canReview = acceptedArtisan && user && !hasUserReviewedJob(post.id, user.id);

                  return (
                    <div key={post.id} className="border rounded-lg bg-white shadow-sm transition-shadow hover:shadow-md">
                        <div className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                           <div className="flex-1">
                                <div className="flex items-center gap-3">
                                   <span className={`px-3 py-1 text-sm rounded-full font-medium ${status.color}`}>
                                        {status.text}
                                    </span>
                                    <p className="text-gray-500 text-sm">{new Date(post.tarih).toLocaleDateString('tr-TR')}</p>
                                </div>
                                <button onClick={() => setQuickViewPosting(post)} className="font-bold text-lg text-primary mt-1 block hover:underline text-left">{post.baslik}</button>
                                <p className="text-gray-600 text-sm">{post.kategori} - {post.ilce}</p>
                           </div>
                           <div className="flex items-center gap-4 w-full sm:w-auto">
                             {canReview && (
                                <button
                                    onClick={() => setReviewModal({ isOpen: true, posting: post, artisan: acceptedArtisan })}
                                    className="bg-primary text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-blue-800 transition-colors"
                                >
                                    Hizmeti Değerlendir
                                </button>
                             )}
                              <button 
                                onClick={() => setQuickViewPosting(post)} 
                                className="w-full sm:w-auto text-center bg-slate-200 text-slate-800 font-semibold py-2 px-4 rounded-md text-sm hover:bg-slate-300 transition-colors">
                                  {postingBids.length > 0 ? `Teklifleri Yönet (${postingBids.length})` : 'Detayları Gör'}
                              </button>
                           </div>
                        </div>
                    </div>
                  )
              }) : (
                <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                    <p className="text-gray-600">Henüz iş ilanı vermediniz.</p>
                    <Link to="/ilan-ver" className="mt-4 inline-block bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800 transition-colors">
                        İlk İlanını Şimdi Ver
                    </Link>
                </div>
              )}
            </div>
          </div>
        );
      case 'mesajlarim':
        return (
             <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-semibold">Mesaj Kutusu</h3>
                <p className="text-gray-600 mt-2">Tüm mesajlaşmalarınızı görmek için mesaj kutunuza gidin.</p>
                <Link to="/mesajlarim" className="mt-4 inline-block bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800 transition-colors">
                    Mesajlarıma Git
                </Link>
            </div>
        );
      case 'favorilerim':
        return (
            <div>
              <h3 className="text-xl font-semibold mb-4">Favori Ustalarım</h3>
              {favoriteArtisans.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-6">
                  {favoriteArtisans.map(artisan => (
                    <ArtisanCard key={artisan.id} artisan={artisan} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                  <p className="text-gray-600">Henüz favori ustanız yok.</p>
                  <Link to="/ustalar" className="mt-4 inline-block bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800 transition-colors">
                    Usta Keşfet
                  </Link>
                </div>
              )}
            </div>
          );
      case 'yorumlarim':
        return (
            <div>
              <h3 className="text-xl font-semibold mb-4">Yaptığım Yorumlar</h3>
               <div className="space-y-6">
                {myReviews.length > 0 ? myReviews.map(review => {
                    const artisan = artisans.find(a => a.id === review.usta_id);
                    return (
                        <div key={review.id} className="bg-white p-5 border rounded-xl shadow-sm transition-shadow hover:shadow-md">
                            <div className="flex justify-between items-start mb-3">
                                {artisan ? (
                                    <div className="flex items-center gap-3">
                                        <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <p className="text-sm text-gray-500">Yorum yapılan usta</p>
                                            <Link to={`/usta/${artisan.id}`} className="font-bold text-primary hover:underline">
                                                {artisan.ad_soyad}
                                            </Link>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="font-bold text-gray-800">Usta: Bilinmiyor</p>
                                )}
                                <div className="text-right flex-shrink-0 ml-4">
                                    <p className="text-sm text-gray-500">{new Date(review.tarih).toLocaleDateString('tr-TR')}</p>
                                    <div className="mt-1 flex justify-end">
                                        <StarRating rating={review.puan} />
                                    </div>
                                </div>
                            </div>
                            <blockquote className="mt-2 text-gray-700 italic bg-slate-50 p-4 rounded-lg border-l-4 border-primary-light">
                                <p>"{review.yorum_metni}"</p>
                            </blockquote>
                        </div>
                    )
                }) : <p>Henüz hiç yorum yapmadınız.</p>}
              </div>
            </div>
          );
      case 'profilim':
        const inputClass = (field: keyof typeof profileErrors) => `w-full p-2 border rounded-md focus:outline-none focus:ring-2 ${profileErrors[field] ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`;
        
        return (
            <div>
              <h3 className="text-xl font-semibold mb-6">Profil Bilgilerim</h3>
               <div className="flex flex-col items-center md:items-start space-y-6">
                 <div className="flex flex-col md:flex-row items-center gap-6 w-full">
                    <div className="relative">
                        <img src={photoPreview || `https://i.pravatar.cc/150?u=${user?.email}`} alt="Profil Fotoğrafı" className="w-24 h-24 rounded-full object-cover border-4 border-gray-200" />
                        {isEditing && (
                            <label htmlFor="profilFoto" className="absolute -bottom-2 -right-2 cursor-pointer bg-primary text-white p-2 rounded-full hover:bg-blue-800 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828zM5 14H3v2h2v-2z" />
                                </svg>
                            </label>
                        )}
                         {isEditing && <input type="file" id="profilFoto" onChange={handlePhotoChange} className="hidden" accept="image/png, image/jpeg" />}
                    </div>
                    <div className="flex-1 w-full">
                        {isEditing ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="font-semibold text-gray-700">Ad Soyad</label>
                                    <input type="text" name="ad_soyad" value={profileData.ad_soyad} onChange={handleProfileChange} className={inputClass('ad_soyad')} />
                                    {profileErrors.ad_soyad && <p className="text-red-500 text-sm mt-1">{profileErrors.ad_soyad}</p>}
                                </div>
                                <div>
                                    <label className="font-semibold text-gray-700">Telefon</label>
                                    <input type="tel" name="telefon" value={profileData.telefon} onChange={handleProfileChange} className={inputClass('telefon')} maxLength={10} />
                                    {profileErrors.telefon && <p className="text-red-500 text-sm mt-1">{profileErrors.telefon}</p>}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h4 className="text-2xl font-bold text-gray-800">{user?.ad_soyad}</h4>
                                <p className="text-gray-600">{user?.email}</p>
                                <p className="text-gray-600">{user?.telefon}</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="w-full md:w-auto mt-4 md:mt-0 md:ml-auto">
                    {isEditing ? (
                        <div className="flex gap-4">
                            <button onClick={handleProfileUpdate} disabled={isUpdating} className="bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800 disabled:bg-gray-400">
                                {isUpdating ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                            </button>
                            <button onClick={() => { setIsEditing(false); setProfileData({ ad_soyad: user?.ad_soyad || '', telefon: user?.telefon || ''}); setPhotoPreview(user?.profil_foto || null); }} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300">
                                İptal
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="bg-slate-200 text-slate-800 font-semibold py-2 px-6 rounded-md hover:bg-slate-300 transition-colors">
                            Bilgileri Düzenle
                        </button>
                    )}
                </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  const TabButton = ({ tab, label, count }: { tab: Tab, label: string, count?: number }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full text-left p-3 rounded-md font-semibold transition-colors flex justify-between items-center ${activeTab === tab ? 'bg-primary text-white' : 'text-gray-600 hover:bg-slate-100'}`}
    >
      <span>{label}</span>
      {count !== undefined && count > 0 && (
          <span className={`text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ${activeTab === tab ? 'bg-white text-primary' : 'bg-primary-light text-primary'}`}>
              {count}
          </span>
      )}
    </button>
  );

  return (
    <div className="container mx-auto px-6 py-8">
      {confirmationModal.isOpen && (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative animate-fade-in-down">
                <h2 className="text-xl font-bold mb-4">{confirmationModal.type === 'accept' ? 'Teklifi Onayla' : 'Teklifi Reddet'}</h2>
                <p className="text-gray-600 mb-6">
                    {confirmationModal.type === 'accept' 
                        ? 'Bu teklifi onaylamak istediğinizden emin misiniz? Diğer tüm bekleyen teklifler reddedilecektir.' 
                        : 'Bu teklifi reddetmek istediğinizden emin misiniz? Bu işlem geri alınamaz.'}
                </p>
                <div className="flex justify-end gap-4">
                    <button onClick={() => setConfirmationModal({ isOpen: false, type: 'accept', bid: null, posting: null })} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">İptal</button>
                    <button onClick={handleConfirmation} className={`${confirmationModal.type === 'accept' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'} text-white px-4 py-2 rounded-md`}>
                        {confirmationModal.type === 'accept' ? 'Onayla' : 'Reddet'}
                    </button>
                </div>
            </div>
        </div>
      )}
      {reviewModal.isOpen && (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in-down">
                 <button onClick={() => setReviewModal({ isOpen: false, posting: null, artisan: null })} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl" aria-label="Kapat">&times;</button>
                <h2 className="text-2xl font-bold mb-4">Hizmeti Değerlendir</h2>
                <p className="mb-4"><strong>Usta:</strong> {reviewModal.artisan?.ad_soyad}</p>
                <form onSubmit={handleReviewSubmit}>
                    <div className="mb-4">
                        <p className="font-semibold mb-2">Puanınız:</p>
                        <div className="flex text-3xl cursor-pointer">
                            {[1, 2, 3, 4, 5].map(star => (<button type="button" key={star} onClick={() => setReviewRating(star)} className={`pr-1 transition-colors ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}>★</button>))}
                        </div>
                    </div>
                    <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Deneyiminizi anlatın..." className="w-full h-32 p-2 border rounded-md focus:ring-primary focus:border-primary"></textarea>
                    <div className="flex justify-end gap-4 mt-4">
                        <button type="button" onClick={() => setReviewModal({ isOpen: false, posting: null, artisan: null })} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">İptal</button>
                        <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-800">Gönder</button>
                    </div>
                </form>
            </div>
        </div>
      )}
      {renderQuickViewModal()}
      <NotificationPermissionBanner />
      <h1 className="text-3xl font-bold mb-2">Müşteri Panelim</h1>
      <p className="text-gray-600 mb-6">Hoş geldiniz, {user?.ad_soyad}. İlanlarınızı ve mesajlarınızı buradan yönetebilirsiniz.</p>
      
      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="bg-white p-4 rounded-lg shadow-md space-y-2 h-fit sticky top-24">
            <TabButton tab="ilanlarim" label="Verdiğim İş İlanları" count={newBidsCount} />
            <TabButton tab="mesajlarim" label="Mesajlarım" count={unreadCount} />
            <TabButton tab="favorilerim" label="Favori Ustalarım" />
            <TabButton tab="yorumlarim" label="Yaptığım Yorumlar" />
            <TabButton tab="profilim" label="Profil Bilgilerim" />
          </div>
        </aside>

        <main className="lg:col-span-3">
            <div className="bg-white p-6 rounded-lg shadow-md min-h-[400px]">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboardPage;