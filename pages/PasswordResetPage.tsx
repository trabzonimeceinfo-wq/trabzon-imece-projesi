
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const PasswordResetPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { sendPasswordResetEmail } = useAuth();

  const validateEmail = (email: string) => {
    if (!email) {
      setError('E-posta adresi gereklidir.');
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateEmail(email)) {
      setIsLoading(true);
      try {
        await sendPasswordResetEmail(email);
        setIsSubmitted(true);
      } catch (error) {
        // Firebase handles not revealing if an email exists for security reasons.
        // We will always show success to the user.
        console.error("Password reset error:", error);
        setIsSubmitted(true); 
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg text-center">
            <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h1 className="text-2xl font-bold text-gray-800">Talimatlar Gönderildi</h1>
            <p className="text-gray-600">
              Eğer <span className="font-semibold">{email}</span> adresi sistemimizde kayıtlı ise, şifre sıfırlama bağlantısı gönderilmiştir. Lütfen e-posta kutunuzu kontrol edin.
            </p>
            <Link to="/giris" className="inline-block mt-4 text-primary font-bold hover:underline">
              Giriş Sayfasına Dön
            </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800">Şifreni Sıfırla</h1>
        <p className="text-center text-sm text-gray-600">
          Hesabınıza ait e-posta adresini girin, size şifrenizi sıfırlamanız için bir bağlantı gönderelim.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-bold text-gray-600 block">E-posta</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@mail.com"
              className={`w-full p-3 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:bg-white focus:ring-2 ${error ? 'ring-red-500' : 'focus:ring-primary'}`}
              required
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
          <div>
            <button type="submit" disabled={isLoading} className="w-full py-3 mt-2 font-bold text-white bg-primary rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400">
              {isLoading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'}
            </button>
          </div>
          <div className="text-center">
            <Link to="/giris" className="text-sm text-secondary hover:underline">Giriş'e Geri Dön</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PasswordResetPage;