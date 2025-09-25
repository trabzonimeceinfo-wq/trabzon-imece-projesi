


import React, { useState, useMemo, useCallback, useEffect } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useArtisan } from '../context/ArtisanContext';
import { useJobPosting } from '../context/JobPostingContext';
import { UserRole, OnayDurumu, ArtisanProfile, User } from '../types';
import { useNotification } from '../context/NotificationContext';

type Tab = 'dashboard' | 'pending' | 'approved' | 'rejected';

// --- SVG Icons for Stat Cards ---
const UsersStatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 0112 13a5.975 5.975 0 013 1.803M15 21a9 9 0 00-3-5.5" /></svg>
);
const ClockStatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const ClipboardListIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
);

const AdminPage: React.FC = () => {
    const { user, getAllUsers } = useAuth();
    const { artisans, updateArtisanStatus } = useArtisan();
    const { jobPostings } = useJobPosting();
    const { addNotification } = useNotification();
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');
    const [allUsers, setAllUsers] = useState<User[]>([]);

    useEffect(() => {
        if(user?.rol === UserRole.Admin){
            getAllUsers().then(setAllUsers);
        }
    }, [user, getAllUsers]);

    const stats = useMemo(() => {
        const pendingCount = artisans.filter(a => a.onay_durumu === OnayDurumu.Beklemede).length;
        const totalArtisans = artisans.length;
        const totalCustomers = allUsers.filter(u => u.rol === UserRole.Customer).length;
        const activeJobs = jobPostings.filter(p => p.durum === 'aktif').length;
        return { pendingCount, totalArtisans, totalCustomers, activeJobs };
    }, [artisans, jobPostings, allUsers]);

    const handleUpdateStatus = useCallback(async (artisanId: string, status: OnayDurumu) => {
        const artisan = artisans.find(a => a.id === artisanId);
        if (!artisan) return;

        await updateArtisanStatus(artisanId, status);
        
        if (status === OnayDurumu.Onaylandi) {
             await addNotification({
                userId: artisan.kullanici_id,
                message: "Tebrikler! Usta başvurunuz onaylandı.",
                link: `/usta/${artisan.id}`
            });
        } else if (status === OnayDurumu.Reddedildi) {
             await addNotification({
                userId: artisan.kullanici_id,
                message: "Üzgünüz, usta başvurunuz reddedildi."
            });
        }
    }, [updateArtisanStatus, addNotification, artisans]);
    
    // Note: The top-level user/role check has been removed.
    // The ProtectedRoute component now handles this authorization logic.
    // This component will only render if the user is a logged-in admin.

    const ArtisanRow: React.FC<{ artisan: ArtisanProfile, showActions: boolean }> = ({ artisan, showActions }) => {
        const artisanUser = allUsers.find(u => u.id === artisan.kullanici_id);
        
        return (
            <tr className="border-b hover:bg-gray-50">
                <td className="p-3">
                    <div className="flex items-center">
                        <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-10 h-10 rounded-full object-cover"/>
                        <div className="ml-3">
                            <p className="font-semibold">{artisan.ad_soyad}</p>
                            <p className="text-sm text-gray-500">{artisanUser?.email}</p>
                        </div>
                    </div>
                </td>
                <td className="p-3">{artisan.ana_kategori}</td>
                <td className="p-3">{artisan.hizmet_verilen_ilceler.join(', ')}</td>
                {showActions && (
                    <td className="p-3 text-right">
                        <button onClick={() => handleUpdateStatus(artisan.id, OnayDurumu.Onaylandi)} className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-md hover:bg-green-600 mr-2">Onayla</button>
                        <button onClick={() => handleUpdateStatus(artisan.id, OnayDurumu.Reddedildi)} className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-md hover:bg-red-600">Reddet</button>
                    </td>
                )}
            </tr>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Genel Bakış</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                                <div className="bg-blue-100 p-3 rounded-full"><UsersStatIcon className="h-6 w-6 text-blue-600"/></div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500">Toplam Usta</p>
                                    <p className="text-2xl font-bold">{stats.totalArtisans}</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                                <div className="bg-yellow-100 p-3 rounded-full"><ClockStatIcon className="h-6 w-6 text-yellow-600"/></div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500">Onay Bekleyen Başvuru</p>
                                    <p className="text-2xl font-bold">{stats.pendingCount}</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                                <div className="bg-green-100 p-3 rounded-full"><ClipboardListIcon className="h-6 w-6 text-green-600"/></div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500">Aktif İş İlanı</p>
                                    <p className="text-2xl font-bold">{stats.activeJobs}</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <Link to="/admin/email-sablonlari" className="text-primary hover:underline font-semibold">
                                E-posta Şablonlarını Görüntüle &rarr;
                            </Link>
                        </div>
                    </div>
                );
            case 'pending':
            case 'approved':
            case 'rejected':
                const statusMap = {
                    pending: OnayDurumu.Beklemede,
                    approved: OnayDurumu.Onaylandi,
                    rejected: OnayDurumu.Reddedildi
                };
                const titleMap = {
                    pending: 'Onay Bekleyen Başvurular',
                    approved: 'Onaylanmış Ustalar',
                    rejected: 'Reddedilmiş Başvurular'
                };
                const list = artisans.filter(a => a.onay_durumu === statusMap[activeTab]);

                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">{titleMap[activeTab]} ({list.length})</h2>
                        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-3 font-semibold">Usta Bilgileri</th>
                                        <th className="p-3 font-semibold">Kategori</th>
                                        <th className="p-3 font-semibold">Hizmet İlçeleri</th>
                                        {activeTab === 'pending' && <th className="p-3 font-semibold text-right">İşlemler</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.length > 0 ? list.map(artisan => <ArtisanRow key={artisan.id} artisan={artisan} showActions={activeTab === 'pending'} />) : (
                                        <tr><td colSpan={activeTab === 'pending' ? 4 : 3} className="p-4 text-center text-gray-500">Bu listede gösterilecek başvuru yok.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
             default: return null;
        }
    }

    const TabButton = ({ tab, label }: { tab: Tab, label: string }) => (
        <button onClick={() => setActiveTab(tab)} className={`w-full text-left px-4 py-2 text-sm font-medium rounded-md ${activeTab === tab ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-200'}`}>
          {label}
        </button>
    );

    return (
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-6">Admin Paneli</h1>
          <div className="flex flex-col md:flex-row gap-8">
            <aside className="md:w-1/4">
              <div className="bg-white p-4 rounded-lg shadow-md flex flex-col space-y-2">
                <TabButton tab="dashboard" label="Genel Bakış" />
                <TabButton tab="pending" label={`Onay Bekleyenler (${stats.pendingCount})`} />
                <TabButton tab="approved" label="Onaylanmış Ustalar" />
                <TabButton tab="rejected" label="Reddedilmiş Başvurular" />
              </div>
            </aside>
            <main className="flex-1">
              {renderContent()}
            </main>
          </div>
        </div>
    );
};

export default AdminPage;