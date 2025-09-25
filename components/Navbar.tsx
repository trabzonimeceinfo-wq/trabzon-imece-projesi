






import React, { useState, useMemo, useEffect, useRef } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useMessages } from '../context/MessageContext';
import { useBid } from '../context/BidContext';
import { useJobPosting } from '../context/JobPostingContext';
import { UserRole } from '../types';
import { useNotification } from '../context/NotificationContext';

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


const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { unreadCount: unreadMessageCount } = useMessages();
  const { bids } = useBid();
  const { jobPostings } = useJobPosting();
  const { notifications, unreadCount: unreadNotificationCount, markAllAsRead } = useNotification();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
            setIsNotificationOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotificationToggle = () => {
    setIsNotificationOpen(prev => {
        if (!prev) { // If opening
            markAllAsRead();
        }
        return !prev;
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };
  
  const panelNotificationCount = useMemo(() => {
    if (!user) return 0;

    // For customers, count pending bids on their active job postings.
    if (user.rol === UserRole.Customer) {
        const myActivePostingIds = jobPostings
            .filter(p => p.musteri_id === user.id && p.durum === 'aktif')
            .map(p => p.id);
        
        return bids.filter(b => 
            myActivePostingIds.includes(b.jobPostingId) && b.status === 'beklemede'
        ).length;
    }

    // For artisans, count bids that have been approved by customers.
    if (user.rol === UserRole.Artisan) {
        return bids.filter(b => 
            b.artisanId === user.id && b.status === 'onaylandı'
        ).length;
    }

    return 0;
  }, [user, bids, jobPostings]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-extrabold text-primary" onClick={closeMenu}>
            Trabzon<span className="text-secondary">İmece</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/ustalar" className="text-slate-600 hover:text-secondary font-medium transition-colors">Ustaları Keşfet</Link>
            <Link to="/is-ilanlari" className="text-slate-600 hover:text-secondary font-medium transition-colors">İş İlanları</Link>
            <Link to="/ilan-ver" className="text-slate-600 hover:text-secondary font-medium transition-colors">İş İlanı Ver</Link>
            <Link to="/usta-kayit" className="text-slate-600 hover:text-secondary font-medium transition-colors">Usta Olarak Başvur</Link>
          </div>

          <div className="flex items-center">
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  {user.rol === UserRole.Admin && (
                     <Link to="/admin" className="text-red-500 hover:text-red-700 font-semibold transition-colors">Admin Panel</Link>
                  )}
                  <span className="font-semibold text-slate-700">Hoşgeldin, {user.ad_soyad.split(' ')[0]}</span>
                  
                   <div ref={notificationRef} className="relative">
                       <button onClick={handleNotificationToggle} className="relative text-slate-500 hover:text-primary transition-colors" aria-label="Bildirimler">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                          {unreadNotificationCount > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                              {unreadNotificationCount}
                            </span>
                          )}
                      </button>
                      {isNotificationOpen && (
                        <div className="absolute top-full right-0 mt-3 w-80 bg-white rounded-lg shadow-xl border z-50 animate-fade-in-down text-left">
                            <div className="p-3 font-bold border-b text-slate-800">Bildirimler</div>
                            <div className="max-h-96 overflow-y-auto">
                                {notifications.length > 0 ? (
                                    notifications.map(n => (
                                        <Link to={n.link || '#'} key={n.id} className="block p-3 hover:bg-slate-50 border-b last:border-b-0" onClick={() => setIsNotificationOpen(false)}>
                                            <p className={`text-sm ${!n.read ? 'text-slate-800 font-semibold' : 'text-slate-600'}`}>
                                                {!n.read && <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2 align-middle"></span>}
                                                {n.message}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1 pl-4">{formatRelativeTime(n.timestamp)}</p>
                                        </Link>
                                    ))
                                ) : (
                                    <p className="p-4 text-sm text-center text-slate-500">Yeni bildirim yok.</p>
                                )}
                            </div>
                        </div>
                      )}
                   </div>

                   <Link to="/mesajlarim" className="relative text-slate-500 hover:text-primary transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      {unreadMessageCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {unreadMessageCount}
                        </span>
                      )}
                  </Link>

                  <Link to="/panel" className="relative text-slate-500 hover:text-primary transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                     {panelNotificationCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {panelNotificationCount}
                        </span>
                      )}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    Çıkış Yap
                  </button>
                </>
              ) : (
                <Link to="/giris" className="bg-gradient-to-r from-primary to-secondary text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-300">
                  Giriş Yap / Kayıt Ol
                </Link>
              )}
            </div>
            
            <div className="md:hidden flex items-center">
                {user && (
                  <div className="flex items-center space-x-4">
                     <Link to="/mesajlarim" className="relative text-slate-500 hover:text-primary transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        {unreadMessageCount > 0 && <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{unreadMessageCount}</span>}
                    </Link>
                    <Link to="/panel" className="relative text-slate-500 hover:text-primary transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      {panelNotificationCount > 0 && <span className="absolute -top-2 -right-3 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{panelNotificationCount}</span>}
                    </Link>
                  </div>
                )}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="ml-4 p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                >
                    <span className="sr-only">Ana menüyü aç</span>
                    {isMenuOpen ? (
                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    ) : (
                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    )}
                </button>
            </div>

          </div>
        </div>

        <div
          id="mobile-menu"
          className={`transition-all duration-300 ease-in-out overflow-hidden md:hidden ${isMenuOpen ? 'max-h-96 mt-3 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="pt-2 pb-4 space-y-2 border-t">
            <Link to="/ustalar" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">Ustaları Keşfet</Link>
            <Link to="/is-ilanlari" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">İş İlanları</Link>
            <Link to="/ilan-ver" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">İş İlanı Ver</Link>
            <Link to="/usta-kayit" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">Usta Olarak Başvur</Link>
            <div className="border-t my-4"></div>
            {user ? (
              <>
                <button
                  onClick={() => { navigate('/panel'); closeMenu(); }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100"
                >
                    <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        <span className="ml-3">Panelim</span>
                    </span>
                    {panelNotificationCount > 0 && (
                    <span className="bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {panelNotificationCount}
                    </span>
                    )}
                </button>
                {user.rol === UserRole.Admin && (
                  <Link to="/admin" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50 hover:bg-red-100">Admin Panel</Link>
                )}
                <div className="px-3 py-2">
                  <p className="font-semibold text-slate-800">Hoşgeldin, {user.ad_soyad.split(' ')[0]}</p>
                </div>
                <button
                  onClick={() => { handleLogout(); closeMenu(); }}
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-700 bg-red-50 hover:bg-red-100"
                >
                  Çıkış Yap
                </button>
              </>
            ) : (
              <Link to="/giris" onClick={closeMenu} className="block text-center px-3 py-3 rounded-md text-base font-bold text-white bg-primary hover:bg-blue-800 transition-colors">
                Giriş Yap / Kayıt Ol
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;