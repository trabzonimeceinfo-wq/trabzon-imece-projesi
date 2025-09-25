

import React from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Routes, Route, HashRouter } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import { ArtisanProvider } from './context/ArtisanContext';
import { MessageProvider } from './context/MessageContext';
import { BidProvider } from './context/BidContext';
import { JobPostingProvider } from './context/JobPostingContext';
import { NotificationProvider } from './context/NotificationContext';
import { ReviewProvider } from './context/ReviewContext';
import { FirestoreStatusProvider } from './context/FirestoreStatusContext';
import { FavoriteArtisanProvider } from './context/FavoriteArtisanContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ArtisanListPage from './pages/ArtisanListPage';
import ArtisanDetailPage from './pages/ArtisanDetailPage';
import ArtisanRegisterPage from './pages/ArtisanRegisterPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';
import ArtisanDashboardPage from './pages/ArtisanDashboardPage';
import DashboardRedirect from './pages/DashboardRedirect';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import TermsPage from './pages/TermsPage';
import JobPostingListPage from './pages/JobPostingListPage';
import JobPostingDetailPage from './pages/JobPostingDetailPage';
import CreateJobPostingPage from './pages/CreateJobPostingPage';
import MessagesPage from './pages/MessagesPage';
import RegisterPage from './pages/RegisterPage';
import AdminPage from './pages/AdminPage';
import EmailTemplatesPage from './pages/EmailTemplatesPage';
import PasswordResetPage from './pages/PasswordResetPage';
import SetNewPasswordPage from './pages/SetNewPasswordPage';
import FirestoreConnectionErrorPage from './pages/FirestoreConnectionErrorPage';
import FirestoreRecurringErrorPage from './pages/FirestoreRecurringErrorPage';
import ConnectionStatusBanner from './components/ConnectionStatusBanner';
import ProtectedRoute from './components/ProtectedRoute';
import PublicOnlyRoute from './components/PublicOnlyRoute';
import { UserRole } from './types';
import { isFirebaseConfigPlaceholder } from './firebase';
import FirebaseConfigErrorPage from './pages/FirebaseConfigErrorPage';


const AppContent: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Navbar />
            <ConnectionStatusBanner />
            <main className="flex-grow">
                <Routes>
                    {/* --- Public Routes --- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/ustalar" element={<ArtisanListPage />} />
                    <Route path="/ustalar/:category" element={<ArtisanListPage />} />
                    <Route path="/usta/:id" element={<ArtisanDetailPage />} />
                    <Route path="/hakkimizda" element={<AboutPage />} />
                    <Route path="/iletisim" element={<ContactPage />} />
                    <Route path="/sss" element={<FaqPage />} />
                    <Route path="/kullanim-kosullari" element={<TermsPage />} />
                    <Route path="/is-ilanlari" element={<JobPostingListPage />} />
                    <Route path="/is-ilani/:id" element={<JobPostingDetailPage />} />
                    <Route path="/sifre-sifirla" element={<PasswordResetPage />} />
                    <Route path="/yeni-sifre" element={<SetNewPasswordPage />} />
                    <Route path="/firestore-hata-cozumu" element={<FirestoreConnectionErrorPage />} />
                    <Route path="/firestore-tekrarlayan-hata" element={<FirestoreRecurringErrorPage />} />

                    {/* --- Routes for Logged-out Users Only --- */}
                    <Route element={<PublicOnlyRoute />}>
                        <Route path="/usta-kayit" element={<ArtisanRegisterPage />} />
                        <Route path="/kayit" element={<RegisterPage />} />
                        <Route path="/giris" element={<RegisterPage defaultMode="login" />} />
                    </Route>

                    {/* --- Protected Routes --- */}
                    <Route element={<ProtectedRoute roles={[UserRole.Customer, UserRole.Artisan, UserRole.Admin]} />}>
                        <Route path="/panel" element={<DashboardRedirect />} />
                        <Route path="/mesajlarim" element={<MessagesPage />} />
                    </Route>

                    <Route element={<ProtectedRoute roles={[UserRole.Customer]} />}>
                        <Route path="/musteri-panel" element={<CustomerDashboardPage />} />
                        <Route path="/ilan-ver" element={<CreateJobPostingPage />} />
                    </Route>

                    <Route element={<ProtectedRoute roles={[UserRole.Artisan]} />}>
                        <Route path="/usta-panel" element={<ArtisanDashboardPage />} />
                    </Route>

                    <Route element={<ProtectedRoute roles={[UserRole.Admin]} />}>
                        <Route path="/admin" element={<AdminPage />} />
                        <Route path="/admin/email-sablonlari" element={<EmailTemplatesPage />} />
                    </Route>
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

const App: React.FC = () => {
  if (isFirebaseConfigPlaceholder) {
    return <FirebaseConfigErrorPage />;
  }
  
  return (
    <AuthProvider>
      <ArtisanProvider>
        <MessageProvider>
          <JobPostingProvider>
            <NotificationProvider>
              <BidProvider>
                <ReviewProvider>
                  <FirestoreStatusProvider>
                    <FavoriteArtisanProvider>
                        <HashRouter>
                            <AppContent />
                        </HashRouter>
                    </FavoriteArtisanProvider>
                  </FirestoreStatusProvider>
                </ReviewProvider>
              </BidProvider>
            </NotificationProvider>
          </JobPostingProvider>
        </MessageProvider>
      </ArtisanProvider>
    </AuthProvider>
  );
};

export default App;