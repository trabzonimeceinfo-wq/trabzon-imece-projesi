

import React, { useState } from 'react';
// FIX: Removed .tsx extension from local import.
import { useAuth } from './components/AuthContext';
// FIX: Updated react-router-dom imports for v6 compatibility. Replaced 'useHistory' with 'useNavigate'.
// FIX: Fix react-router-dom imports by using a namespace import.
import * as ReactRouterDOM from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '', general: '' });
  const { login } = useAuth();
  // FIX: Replaced useHistory with useNavigate for v6 compatibility.
  const navigate = ReactRouterDOM.useNavigate();

  const validate = () => {
    const newErrors = { email: '', password: '', general: '' };
    let isValid = true;

    if (!email) {
      newErrors.email = 'E-posta adresi gereklidir.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Şifre gereklidir.';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(prev => ({ ...prev, general: '' })); // Reset general error
    if (validate()) {
      try {
        // FIX: The login function is async and requires both email and password.
        await login(email, password);
        // The AuthProvider's onAuthStateChanged will handle the user state update.
        // We can navigate to a generic dashboard and let it redirect to the correct one.
        navigate('/panel');
      } catch (error) {
        if (error instanceof Error) {
            setErrors(prev => ({...prev, general: "Giriş başarısız. Lütfen e-posta ve şifrenizi kontrol edin."}));
        } else {
            setErrors(prev => ({...prev, general: "Bilinmeyen bir hata oluştu."}));
        }
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800">Giriş Yap</h1>
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-bold text-gray-600 block">E-posta</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@mail.com"
              className={`w-full p-3 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:bg-white focus:ring-2 ${errors.email ? 'ring-red-500' : 'focus:ring-primary'}`}
              required
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
             <p className="text-xs text-gray-500 mt-1">Test için 'zeynep@musteri.com' veya 'admin@trabzonimece.com' kullanabilirsiniz.</p>
          </div>
          <div>
            <label htmlFor="password"  className="text-sm font-bold text-gray-600 block">Şifre</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className={`w-full p-3 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:bg-white focus:ring-2 ${errors.password ? 'ring-red-500' : 'focus:ring-primary'}`}
              required
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          {errors.general && <p className="text-red-500 text-sm text-center -mt-2 mb-2">{errors.general}</p>}
          <div>
            <button type="submit" className="w-full py-3 mt-2 font-bold text-white bg-primary rounded-md hover:bg-blue-800 transition-colors">
              Giriş Yap
            </button>
          </div>
          <div className="text-center">
            <a href="#" className="text-sm text-secondary hover:underline">Şifremi unuttum</a>
          </div>
          <div className="text-center text-gray-600">
            Hesabınız yok mu? <ReactRouterDOM.Link to="/kayit" className="font-bold text-primary hover:underline">Kayıt Olun</ReactRouterDOM.Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;