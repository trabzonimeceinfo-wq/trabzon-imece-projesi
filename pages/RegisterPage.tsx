

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { uploadFile } from '../utils/storage';
import { UserRole } from '../types';

interface RegisterPageProps {
  defaultMode?: 'login';
}

const RegisterPage: React.FC<RegisterPageProps> = ({ defaultMode }) => {
    const navigate = useNavigate();
    const { register, login } = useAuth();
    
    type Mode = 'select_role' | 'register_customer' | 'login';
    const [mode, setMode] = useState<Mode>(defaultMode === 'login' ? 'login' : 'select_role');
    const [isLoading, setIsLoading] = useState(false);

    const handleArtisanSelect = () => {
        navigate('/usta-kayit');
    };

    const RoleSelection = () => (
        <div className="w-full max-w-2xl p-8 space-y-6 bg-white rounded-lg shadow-xl animate-fade-in-down">
            <h1 className="text-3xl font-bold text-center text-primary mb-2">Trabzonİmece'ye Katılın</h1>
            <p className="text-center text-gray-600 mb-8">Hangi amaçla kayıt olmak istediğinizi seçin.</p>
            <div className="grid md:grid-cols-2 gap-8">
                <button onClick={() => setMode('register_customer')} className="group text-center p-8 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    <h2 className="text-xl font-bold mt-4 text-gray-800 group-hover:text-primary transition-colors">Müşteriyim</h2>
                    <p className="text-gray-500 mt-1">Usta bulmak ve hizmet almak istiyorum.</p>
                </button>
                <button onClick={handleArtisanSelect} className="group text-center p-8 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <h2 className="text-xl font-bold mt-4 text-gray-800 group-hover:text-primary transition-colors">Ustayım</h2>
                    <p className="text-gray-500 mt-1">Hizmet verip müşteri kazanmak istiyorum.</p>
                </button>
            </div>
            <div className="text-center text-gray-600 pt-4">Zaten bir hesabınız var mı? <button onClick={() => setMode('login')} className="font-bold text-primary hover:underline">Giriş Yapın</button></div>
        </div>
    );
    
    const AuthForm: React.FC<{ initialMode: 'login' | 'register_customer' }> = ({ initialMode }) => {
        const [authMode, setAuthMode] = useState(initialMode);
        
        const [regFormData, setRegFormData] = useState({ adSoyad: '', email: '', telefon: '', sifre: '', sifreTekrar: '' });
        const [regErrors, setRegErrors] = useState<Record<string, string>>({});
        const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
        const [imagePreview, setImagePreview] = useState<string | null>(null);
        const fileInputRef = useRef<HTMLInputElement>(null);
        
        const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
        const [captchaAnswer, setCaptchaAnswer] = useState('');

        const [loginEmail, setLoginEmail] = useState('');
        const [loginPassword, setLoginPassword] = useState('');
        const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
        
        const generateCaptcha = () => {
          setCaptcha({
            num1: Math.ceil(Math.random() * 9),
            num2: Math.ceil(Math.random() * 9)
          });
        };

        useEffect(() => {
          generateCaptcha();
        }, []);

        const handleLoginSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
            setIsLoading(true);
            try {
                await login(loginEmail, loginPassword);
                navigate('/panel');
            } catch (error) {
                setLoginErrors({ general: 'E-posta veya şifre hatalı.' });
            } finally {
                setIsLoading(false);
            }
        };

        const validateRegistration = () => {
            const newErrors: Record<string, string> = {};
            if (!profilePhoto) newErrors.profilFoto = 'Profil fotoğrafı zorunludur.';
            if (!regFormData.adSoyad.trim()) newErrors.adSoyad = 'Ad Soyad zorunludur.';
            if (!regFormData.email.trim() || !/\S+@\S+\.\S+/.test(regFormData.email)) newErrors.email = 'Geçerli bir e-posta girin.';
            if (!regFormData.telefon.trim() || !/^5\d{9}$/.test(regFormData.telefon)) newErrors.telefon = 'Geçerli bir telefon numarası girin (5xx...).';
            if (regFormData.sifre.length < 6) newErrors.sifre = 'Şifre en az 6 karakter olmalıdır.';
            if (regFormData.sifre !== regFormData.sifreTekrar) newErrors.sifreTekrar = 'Şifreler eşleşmiyor.';
            if (parseInt(captchaAnswer, 10) !== captcha.num1 + captcha.num2) {
                newErrors.captcha = 'Güvenlik sorusunun cevabı yanlış.';
            }
            
            setRegErrors(newErrors);
            if (newErrors.captcha) {
                generateCaptcha();
                setCaptchaAnswer('');
            }
            return Object.keys(newErrors).length === 0;
        }

        const handleRegisterSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
            if (!validateRegistration()) return;
            
            setIsLoading(true);
            try {
                const photoURL = await uploadFile(profilePhoto!, 'customer_profiles');
                await register({
                    ad_soyad: regFormData.adSoyad,
                    email: regFormData.email,
                    telefon: regFormData.telefon,
                    sifre: regFormData.sifre,
                    profil_foto: photoURL,
                }, UserRole.Customer);
                navigate('/panel');
            } catch (error) {
                setRegErrors({ general: 'Kayıt sırasında bir hata oluştu. E-posta zaten kullanımda olabilir.' });
                generateCaptcha();
                setCaptchaAnswer('');
            } finally {
                setIsLoading(false);
            }
        };
        
        const handleRegChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const { name, value } = e.target;
            setRegFormData(prev => ({...prev, [name]: value}));
            if(regErrors[name]) setRegErrors(prev => ({...prev, [name]: ''}));
        }

        const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) {
                if (regErrors.profilFoto) setRegErrors(prev => ({ ...prev, profilFoto: '' }));
                setProfilePhoto(file);
                setImagePreview(URL.createObjectURL(file));
            }
        }

        useEffect(() => {
            return () => {
                if(imagePreview) URL.revokeObjectURL(imagePreview);
            }
        }, [imagePreview]);

        const inputClass = (errors: Record<string, string>, field: string) => `w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${errors[field] ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`;
        
        return (
             <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl animate-fade-in-down">
                <div>
                    <div className="flex border-b">
                        <button onClick={() => setAuthMode('login')} className={`py-2 px-6 font-semibold transition-colors duration-300 ${authMode === 'login' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-800'}`}>Giriş Yap</button>
                        <button onClick={() => setAuthMode('register_customer')} className={`py-2 px-6 font-semibold transition-colors duration-300 ${authMode === 'register_customer' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-800'}`}>Kayıt Ol</button>
                    </div>
                </div>
                {authMode === 'register_customer' ? (
                    <>
                    <h1 className="text-2xl font-bold text-center text-primary">Müşteri Olarak Kayıt Ol</h1>
                    <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
                        <div className="flex flex-col items-center gap-4">
                             <button type="button" onClick={() => fileInputRef.current?.click()} className="relative w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-dashed hover:border-primary transition-colors">
                                {imagePreview ? <img src={imagePreview} alt="Önizleme" className="w-full h-full object-cover" /> : <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                             </button>
                             <input type="file" ref={fileInputRef} id="profilFoto" name="profilFoto" onChange={handlePhotoChange} accept="image/png, image/jpeg" required className="hidden"/>
                             {regErrors.profilFoto && <p className="text-red-500 text-sm">{regErrors.profilFoto}</p>}
                        </div>
                        <input type="text" name="adSoyad" placeholder="Ad Soyad" value={regFormData.adSoyad} onChange={handleRegChange} className={inputClass(regErrors, 'adSoyad')} required/>
                        <input type="email" name="email" placeholder="E-posta" value={regFormData.email} onChange={handleRegChange} className={inputClass(regErrors, 'email')} required/>
                        <input type="tel" name="telefon" placeholder="Telefon (5xx...)" value={regFormData.telefon} onChange={handleRegChange} className={inputClass(regErrors, 'telefon')} required/>
                        <input type="password" name="sifre" placeholder="Şifre (en az 6 karakter)" value={regFormData.sifre} onChange={handleRegChange} className={inputClass(regErrors, 'sifre')} required/>
                        <input type="password" name="sifreTekrar" placeholder="Şifre Tekrar" value={regFormData.sifreTekrar} onChange={handleRegChange} className={inputClass(regErrors, 'sifreTekrar')} required/>
                        
                        <div>
                            <label className="font-semibold text-gray-700 flex items-center">
                                Güvenlik Sorusu: <span className="text-primary font-bold ml-2">{captcha.num1} + {captcha.num2} = ?</span>
                            </label>
                            <input
                                type="number"
                                name="captcha"
                                placeholder="Cevap"
                                value={captchaAnswer}
                                onChange={(e) => setCaptchaAnswer(e.target.value)}
                                className={inputClass(regErrors, 'captcha')}
                                required
                            />
                            {regErrors.captcha && <p className="text-red-500 text-sm">{regErrors.captcha}</p>}
                        </div>

                        {regErrors.general && <p className="text-red-500 text-sm text-center">{regErrors.general}</p>}
                        <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold p-3 rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400">{isLoading ? 'Kaydediliyor...' : 'Hesap Oluştur'}</button>
                    </form>
                    </>
                ) : (
                    <>
                    <h1 className="text-2xl font-bold text-center text-primary">Giriş Yap</h1>
                    <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                        <input type="email" placeholder="E-posta" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className={inputClass(loginErrors, 'email')} required/>
                        <input type="password" placeholder="Şifre" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className={inputClass(loginErrors, 'password')} required/>
                        {loginErrors.general && <p className="text-red-500 text-sm text-center">{loginErrors.general}</p>}
                        <Link to="/sifre-sifirla" className="text-sm text-secondary hover:underline block text-right">Şifremi unuttum</Link>
                        <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold p-3 rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400">{isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}</button>
                    </form>
                    </>
                )}
                {initialMode !== 'login' && <button onClick={() => setMode('select_role')} className="text-sm text-secondary hover:underline mt-4">&larr; Rol Seçimine Geri Dön</button>}
            </div>
        );
    };

    const renderContent = () => {
        switch (mode) {
            case 'select_role':
                return <RoleSelection />;
            case 'register_customer':
                return <AuthForm initialMode="register_customer" />;
            case 'login':
                return <AuthForm initialMode="login" />;
            default:
                return <RoleSelection />;
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh] py-12 px-4 bg-slate-50" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}>
           {renderContent()}
        </div>
    );
};

export default RegisterPage;