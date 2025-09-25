
import React, { useMemo } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useArtisan } from '../context/ArtisanContext';
import { useBid } from '../context/BidContext';
import { useJobPosting } from '../context/JobPostingContext';
import { useMessages } from '../context/MessageContext';
import { OnayDurumu, UserRole } from '../types';
import { useReview } from '../context/ReviewContext';
import StarRating from '../components/StarRating';
import { useNotification } from '../context/NotificationContext';
import NotificationPermissionBanner from '../components/NotificationPermissionBanner';

const formatRelativeTime = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (seconds < 5) return "şimdi";
    if (seconds < 60) return `${seconds} san önce`;
    if (minutes < 60) return `${minutes} dak önce`;
    if (hours < 24) return `${hours} sa önce`;
    return `${days} gün önce`;
};


const ArtisanDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { artisans } = useArtisan();
  const { bids } = useBid();
  const { jobPostings } = useJobPosting();
  const { unreadCount } = useMessages();
  const { reviews } = useReview();
  const { notifications, unreadCount: unreadNotificationCount } = useNotification();

  const myArtisanProfile = useMemo(() => {
    if (!user) return null;
    return artisans.find(a => a.kullanici_id === user.id);
  }, [user, artisans]);

  const myBids = useMemo(() => {
    if (!user) return [];
    return bids
      .filter(b => b.artisanId === user.id)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [bids, user]);

  const myReviews = useMemo(() => {
    if (!myArtisanProfile) return [];
    return reviews
      .filter(r => r.usta_id === myArtisanProfile.id)
      .sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime())
      .slice(0, 5); // Show latest 5 reviews
  }, [reviews, myArtisanProfile]);

  // Note: The top-level user/role checks have been removed.
  // The ProtectedRoute component now handles this authorization logic.
  // This component will only render if the user is a logged-in artisan.

  const renderStatusBanner = () => {
    if (!myArtisanProfile) {
        // This can happen briefly while data is loading
        return null;
    }
    switch (myArtisanProfile.onay_durumu) {
      case OnayDurumu.Beklemede:
        return (
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-6 rounded-md shadow" role="alert">
            <p className="font-bold">Profiliniz İnceleniyor</p>
            <p>Başvurunuz alınmıştır ve yöneticilerimiz tarafından incelenmektedir. Onaylandığında size bildirim gönderilecektir.</p>
          </div>
        );
      case OnayDurumu.Reddedildi:
        return (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-800 p-4 mb-6 rounded-md shadow" role="alert">
            <p className="font-bold">Başvurunuz Reddedildi</p>
            <p>Üzgünüz, başvurunuz bu aşamada platform kriterlerimizi karşılamamıştır. Detaylar için e-postanızı kontrol edebilirsiniz.</p>
          </div>
        );
      case OnayDurumu.Onaylandi:
         return (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-800 p-4 mb-6 rounded-md shadow" role="alert">
            <p className="font-bold">Profiliniz Aktif!</p>
            <p>Tebrikler, artık platformumuzda aktif bir ustasınız ve iş ilanlarına teklif verebilirsiniz.</p>
          </div>
        );
      default:
        return null;
    }
  };

  const getBidStatusChip = (status: 'beklemede' | 'onaylandı' | 'reddedildi') => {
      const styles = {
        beklemede: 'bg-yellow-100 text-yellow-800',
        onaylandı: 'bg-green-100 text-green-800',
        reddedildi: 'bg-red-100 text-red-800',
      };
      return <span className={`px-3 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <NotificationPermissionBanner />
      <h1 className="text-3xl font-bold mb-2">Usta Panelim</h1>
      <p className="text-gray-600 mb-6">Hoş geldiniz, {user?.ad_soyad}.</p>
      
      {renderStatusBanner()}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Son Bildirimler</h2>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {notifications.length > 0 ? (
                    notifications.map(n => (
                        <Link to={n.link || '#'} key={n.id} className={`block p-3 rounded-lg border transition-colors ${!n.read ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}>
                        <div className="flex items-start">
                            {!n.read && <span className="flex-shrink-0 inline-block w-2.5 h-2.5 bg-blue-500 rounded-full mr-3 mt-1.5"></span>}
                            <div className="flex-1">
                            <p className={`text-sm ${!n.read ? 'text-slate-800 font-semibold' : 'text-slate-600'}`}>
                                {n.message}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">{formatRelativeTime(n.timestamp)}</p>
                            </div>
                        </div>
                        </Link>
                    ))
                    ) : (
                    <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                        <p className="text-gray-600">Henüz bildiriminiz yok.</p>
                    </div>
                    )}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Tekliflerim</h2>
              <div className="space-y-4">
                {myBids.length > 0 ? (
                  myBids.map(bid => {
                    const job = jobPostings.find(j => j.id === bid.jobPostingId);
                    return (
                      <div key={bid.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <Link to={`/is-ilani/${job?.id}`} className="font-bold text-primary hover:underline">
                              {job ? job.baslik : 'İlan Bulunamadı'}
                            </Link>
                            <p className="text-lg font-bold text-gray-800 mt-1">{bid.amount.toLocaleString('tr-TR')} TL</p>
                          </div>
                          {getBidStatusChip(bid.status)}
                        </div>
                        <p className="text-sm text-gray-600 mt-2 bg-gray-50 p-3 rounded-md">{bid.message}</p>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                    <p className="text-gray-600">Henüz hiç teklif vermediniz.</p>
                    <Link to="/is-ilanlari" className="mt-4 inline-block bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-blue-800 transition-colors">
                      İş İlanlarını Keşfet
                    </Link>
                  </div>
                )}
              </div>
            </div>

             <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Son Yorumlar</h2>
                <div className="space-y-6">
                    {myReviews.length > 0 ? (
                    myReviews.map(review => {
                        const job = jobPostings.find(j => j.id === review.jobPostingId);
                        return (
                        <div key={review.id} className="border-b pb-4 last:border-b-0">
                            <div className="flex justify-between items-start">
                            <div>
                                <p className="font-semibold text-gray-800">{review.musteri_adi}</p>
                                <p className="text-sm text-gray-500">{new Date(review.tarih).toLocaleDateString('tr-TR')}</p>
                            </div>
                            <StarRating rating={review.puan} />
                            </div>
                            <blockquote className="mt-2 text-gray-700 italic bg-slate-50 p-3 rounded-md border-l-4 border-primary-light">
                            <p>"{review.yorum_metni}"</p>
                            </blockquote>
                            {job && (
                            <div className="text-right mt-2">
                                <Link to={`/is-ilani/${job.id}`} className="text-sm text-secondary hover:underline">
                                İlgili İlanı Gör &rarr;
                                </Link>
                            </div>
                            )}
                        </div>
                        )
                    })
                    ) : (
                    <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                        <p className="text-gray-600">Henüz hiç yorum almadınız.</p>
                    </div>
                    )}
                </div>
            </div>
        </div>
        
        <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Hızlı Erişim</h3>
                <ul className="space-y-3">
                    <li><Link to={`/usta/${myArtisanProfile?.id}`} className="font-semibold text-primary hover:underline">Profilimi Görüntüle</Link></li>
                    <li>
                      <Link to="/mesajlarim" className="font-semibold text-primary hover:underline flex justify-between items-center">
                        <span>Mesajlarım</span>
                        {unreadCount > 0 && <span className="bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{unreadCount}</span>}
                      </Link>
                    </li>
                    <li>
                      <Link to="/usta-panel" className="font-semibold text-primary hover:underline flex justify-between items-center">
                        <span>Bildirimlerim</span>
                        {unreadNotificationCount > 0 && <span className="bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{unreadNotificationCount}</span>}
                      </Link>
                    </li>
                    <li><Link to="/is-ilanlari" className="font-semibold text-primary hover:underline">Yeni İş İlanları</Link></li>
                </ul>
            </div>
        </aside>

      </div>
    </div>
  );
};

export default ArtisanDashboardPage;
