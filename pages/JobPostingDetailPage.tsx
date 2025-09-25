
import React, { useState, useMemo, useEffect } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useBid } from '../context/BidContext';
import { useArtisan } from '../context/ArtisanContext';
import { useJobPosting } from '../context/JobPostingContext';
import { useReview } from '../context/ReviewContext';
import { JobPosting, UserRole, Bid, User } from '../types';
import { CATEGORIES } from '../constants';
import StarRating from '../components/StarRating';

const formatJobDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' });
}

const JobPostingDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { user, getUserById } = useAuth();
    const { artisans } = useArtisan();
    const { bids, addBid, acceptBid, rejectBid } = useBid();
    const { jobPostings } = useJobPosting();
    const { addReview, hasUserReviewedJob } = useReview();

    const [notification, setNotification] = useState<string | null>(null);
    const [poster, setPoster] = useState<User | null>(null);

    const posting = useMemo(() => jobPostings.find(p => p.id === id), [id, jobPostings]);

    useEffect(() => {
        if (posting) {
            getUserById(posting.musteri_id).then(setPoster);
        }
    }, [posting, getUserById]);

    const postingBids = useMemo(() =>
        bids.filter(b => b.jobPostingId === posting?.id)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
        [bids, posting]
    );

    const acceptedBid = useMemo(() => postingBids.find(b => b.status === 'onaylandı'), [postingBids]);

    const postingStatus = useMemo(() => {
        if (!posting) return 'aktif';
        return acceptedBid ? 'tamamlandı' : posting.durum;
    }, [posting, acceptedBid]);

    const isOwner = user && user.id === posting?.musteri_id;
    const isArtisan = user?.rol === UserRole.Artisan;
    const hasAlreadyBid = user ? postingBids.some(bid => bid.artisanId === user.id) : false;
    const hasReviewed = user && posting ? hasUserReviewedJob(posting.id, user.id) : false;

    // States for modals
    const [isBidModalOpen, setIsBidModalOpen] = useState(false);
    const [bidAmount, setBidAmount] = useState('');
    const [bidMessage, setBidMessage] = useState('');
    const [bidErrors, setBidErrors] = useState({ amount: '', message: '' });

    const [confirmationModal, setConfirmationModal] = useState({ isOpen: false, type: 'accept' as 'accept' | 'reject', bid: null as Bid | null });

    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [reviewRating, setReviewRating] = useState(0);
    const [reviewText, setReviewText] = useState('');
    
    useEffect(() => {
        if (notification) {
          const timer = setTimeout(() => setNotification(null), 4000);
          return () => clearTimeout(timer);
        }
    }, [notification]);

    if (!posting) {
        return <div className="text-center py-20">İlan yükleniyor veya bulunamadı...</div>;
    }

    const categoryDetails = CATEGORIES.find(cat => cat.name === posting.kategori);

    const handleCloseBidModal = () => {
        setIsBidModalOpen(false);
        setBidAmount('');
        setBidMessage('');
        setBidErrors({ amount: '', message: '' });
    };

    const handleBidSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errors = { amount: '', message: '' };
        if (!bidAmount || isNaN(parseFloat(bidAmount)) || parseFloat(bidAmount) <= 0) {
            errors.amount = 'Geçerli bir tutar girin.';
        }
        if (bidMessage.trim().length < 10) {
            errors.message = 'Mesajınız en az 10 karakter olmalıdır.';
        }
        setBidErrors(errors);

        if (errors.amount || errors.message || !user) return;
        
        await addBid({ jobPostingId: posting.id, amount: parseFloat(bidAmount), message: bidMessage }, posting);
        setNotification('Teklifiniz başarıyla gönderildi!');
        handleCloseBidModal();
    };

    const handleConfirmation = async () => {
        const { bid, type } = confirmationModal;
        if (!bid || !posting) return;

        if (type === 'accept') {
            await acceptBid(bid, posting);
            setNotification('Teklif onaylandı!');
        } else {
            await rejectBid(bid, posting);
            setNotification('Teklif reddedildi.');
        }

        setConfirmationModal({ isOpen: false, type: 'accept', bid: null });
    };

    const handleReviewSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (reviewRating === 0 || !reviewText.trim() || !acceptedBid) return;
        
        const artisanProfile = artisans.find(a => a.kullanici_id === acceptedBid.artisanId);
        if (!artisanProfile || !user) return;

        await addReview({
            usta_id: artisanProfile.id,
            musteri_id: user.id,
            musteri_adi: user.ad_soyad,
            jobPostingId: posting.id,
            puan: reviewRating,
            yorum_metni: reviewText,
        });

        setNotification('Değerlendirmeniz için teşekkür ederiz!');
        setIsReviewModalOpen(false);
        setReviewRating(0);
        setReviewText('');
    };

    const getArtisanForBid = (bid: Bid) => artisans.find(a => a.kullanici_id === bid.artisanId);

    return (
        <div className="container mx-auto px-6 py-8">
            {notification && (
                <div className="fixed top-24 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-down z-50">
                    {notification}
                </div>
            )}
            
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-secondary font-semibold">{posting.kategori}</p>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1">{posting.baslik}</h1>
                        <div className="flex flex-wrap items-center text-sm text-gray-500 mt-3 gap-x-4 gap-y-1">
                            <div className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg><span>{posting.ilce}</span></div>
                            <div className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg><span>{formatJobDate(posting.tarih)}</span></div>
                            {poster && <div className="flex items-center"><img src={poster.profil_foto} alt={poster.ad_soyad} className="w-5 h-5 rounded-full mr-1.5 object-cover" /><span>{poster.ad_soyad}</span></div>}
                        </div>
                    </div>
                    <span className={`px-4 py-1.5 text-sm rounded-full font-semibold whitespace-nowrap ${postingStatus === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}>
                        {postingStatus === 'aktif' ? 'Aktif' : 'Tamamlandı'}
                    </span>
                </div>
                <div className="mt-6 border-t pt-6">
                    <h2 className="text-xl font-bold mb-3">İş Açıklaması</h2>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{posting.aciklama}</p>
                </div>
            </div>

            {isArtisan && postingStatus === 'aktif' && (
                <div className="text-center mb-8">
                    <button onClick={() => setIsBidModalOpen(true)} disabled={hasAlreadyBid} className="bg-accent text-white font-bold px-8 py-3 rounded-lg hover:bg-orange-600 transition-all shadow disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {hasAlreadyBid ? 'Teklif Verildi' : 'Bu İşe Teklif Ver'}
                    </button>
                </div>
            )}
            
            {isOwner && postingStatus === 'tamamlandı' && !hasReviewed && acceptedBid &&(
                <div className="bg-blue-50 p-6 rounded-lg shadow-md mb-8 text-center">
                    <h3 className="text-xl font-bold text-primary">Hizmeti Değerlendirin</h3>
                    <p className="text-gray-600 my-2">Bu iş için aldığınız hizmeti değerlendirerek diğer kullanıcılara yardımcı olun.</p>
                    <button onClick={() => setIsReviewModalOpen(true)} className="bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800">
                        Yorum Yap
                    </button>
                </div>
            )}

            {isOwner && (
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Gelen Teklifler ({postingBids.length})</h2>
                    {postingBids.length > 0 ? (
                        <div className="space-y-4">
                        {postingBids.map(bid => {
                            const artisan = getArtisanForBid(bid);
                            if (!artisan) {
                                return (
                                    <div key={bid.id} className="border rounded-lg p-4 bg-gray-50 text-gray-500">
                                        <p>Bu teklifi yapan usta artık sistemde kayıtlı değil.</p>
                                        <p className="text-sm">Teklif Tutarı: {bid.amount.toLocaleString('tr-TR')} TL</p>
                                    </div>
                                );
                            }
                            const isAccepted = bid.status === 'onaylandı';
                            const isRejected = bid.status === 'reddedildi';
                            return (
                                <div key={bid.id} className={`border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start gap-4 transition-all ${isAccepted ? 'bg-green-50 border-green-200' : isRejected ? 'bg-red-50 border-red-200' : 'hover:shadow-md'}`}>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-12 h-12 rounded-full object-cover"/>
                                            <div>
                                                <Link to={`/usta/${artisan.id}`} className="font-bold text-primary hover:underline">{artisan.ad_soyad}</Link>
                                                <div className="flex items-center text-sm text-gray-500"><StarRating rating={artisan.puan} /> <span className="ml-1">({artisan.yorum_sayisi} yorum)</span></div>
                                            </div>
                                        </div>
                                        <p className="text-lg font-bold text-gray-800 my-2">{bid.amount.toLocaleString('tr-TR')} TL</p>
                                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md">{bid.message}</p>
                                    </div>
                                    <div className="flex sm:flex-col items-end gap-2 w-full sm:w-auto">
                                        <span className="text-xs text-gray-500">{formatJobDate(bid.timestamp)}</span>
                                        {bid.status === 'beklemede' && postingStatus === 'aktif' && (
                                            <div className="flex gap-2 mt-2">
                                                <button onClick={() => setConfirmationModal({isOpen: true, type: 'accept', bid})} className="bg-green-500 text-white font-bold px-4 py-1.5 rounded-md hover:bg-green-600 text-sm">Onayla</button>
                                                <button onClick={() => setConfirmationModal({isOpen: true, type: 'reject', bid})} className="bg-red-500 text-white font-bold px-4 py-1.5 rounded-md hover:bg-red-600 text-sm">Reddet</button>
                                            </div>
                                        )}
                                        {isAccepted && <div className="text-sm font-bold text-green-700 bg-green-200 px-3 py-1 rounded-full mt-2">Onaylandı</div>}
                                        {isRejected && <div className="text-sm font-bold text-red-700 bg-red-200 px-3 py-1 rounded-full mt-2">Reddedildi</div>}
                                    </div>
                                </div>
                            );
                        })}
                        </div>
                    ) : ( <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg text-gray-600">Henüz teklif gelmedi.</div> )}
                 </div>
            )}

            {isReviewModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in-down">
                        <h2 className="text-2xl font-bold mb-4">Hizmeti Değerlendir</h2>
                        <form onSubmit={handleReviewSubmit}>
                            <div className="mb-4">
                                <p className="font-semibold mb-2">Puanınız:</p>
                                <div className="flex text-3xl cursor-pointer">
                                    {[1, 2, 3, 4, 5].map(star => (<button type="button" key={star} onClick={() => setReviewRating(star)} className={`pr-1 transition-colors ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}>★</button>))}
                                </div>
                            </div>
                            <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Deneyiminizi anlatın..." className="w-full h-32 p-2 border rounded-md focus:ring-primary focus:border-primary"></textarea>
                            <div className="flex justify-end gap-4 mt-4">
                                <button type="button" onClick={() => setIsReviewModalOpen(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">İptal</button>
                                <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-800">Gönder</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isBidModalOpen && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={handleCloseBidModal}>
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative animate-fade-in-down" onClick={e => e.stopPropagation()}>
                        <button onClick={handleCloseBidModal} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl" aria-label="Kapat">&times;</button>
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Teklif Ver</h2>
                        <form onSubmit={handleBidSubmit} noValidate>
                            <div>
                                <label htmlFor="bidAmount" className="block text-gray-700 font-semibold mb-2">Teklif Tutarı (TL)</label>
                                <input 
                                    type="number" 
                                    id="bidAmount"
                                    value={bidAmount} 
                                    onChange={e => setBidAmount(e.target.value)} 
                                    placeholder="250" 
                                    className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 bg-slate-50 ${bidErrors.amount ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`} 
                                />
                                {bidErrors.amount && <p className="text-red-500 text-sm mt-1">{bidErrors.amount}</p>}
                            </div>
                            <div className="mt-4">
                                <label htmlFor="bidMessage" className="block text-gray-700 font-semibold mb-2">Mesajınız</label>
                                <textarea 
                                    id="bidMessage"
                                    value={bidMessage} 
                                    onChange={e => setBidMessage(e.target.value)} 
                                    placeholder="İşle ilgili tecrübenizi ve teklif detaylarınızı yazın..." 
                                    rows={4}
                                    className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 bg-slate-50 ${bidErrors.message ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
                                ></textarea>
                                 {bidErrors.message && <p className="text-red-500 text-sm mt-1">{bidErrors.message}</p>}
                            </div>
                            <div className="flex justify-end gap-4 mt-6">
                                <button type="button" onClick={handleCloseBidModal} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300 font-semibold transition-colors">İptal</button>
                                <button type="submit" className="bg-primary text-white px-6 py-2 rounded-md hover:bg-blue-800 font-semibold transition-colors">Teklifi Gönder</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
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
                            <button onClick={() => setConfirmationModal({ isOpen: false, type: 'accept', bid: null })} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">İptal</button>
                            <button onClick={handleConfirmation} className={`${confirmationModal.type === 'accept' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'} text-white px-4 py-2 rounded-md`}>
                                {confirmationModal.type === 'accept' ? 'Onayla' : 'Reddet'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobPostingDetailPage;
