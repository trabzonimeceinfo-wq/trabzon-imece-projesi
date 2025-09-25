import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { auth } from '../firebase';
// FIX: Removed v9 imports; using v8 namespaced syntax from auth object.

const SetNewPasswordPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isValidToken, setIsValidToken] = useState<boolean>(false);
    
    const oobCode = searchParams.get('oobCode');

    useEffect(() => {
        if (!oobCode) {
            setIsValidToken(false);
            setIsLoading(false);
            return;
        }

        // FIX: Use v8 namespaced syntax for verifyPasswordResetCode.
        auth.verifyPasswordResetCode(oobCode)
            .then(() => {
                setIsValidToken(true);
            })
            .catch(() => {
                setIsValidToken(false);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [oobCode]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) {
            setError('Şifre en az 6 karakter olmalıdır.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Şifreler eşleşmiyor.');
            return;
        }
        if (oobCode) {
            try {
                // FIX: Use v8 namespaced syntax for confirmPasswordReset.
                await auth.confirmPasswordReset(oobCode, password);
                setSuccess('Şifreniz başarıyla güncellendi. Giriş sayfasına yönlendiriliyorsunuz...');
                setTimeout(() => navigate('/giris'), 3000);
            } catch (err) {
                setError("Şifre güncellenirken bir hata oluştu. Bağlantı süresi dolmuş olabilir.");
            }
        }
    };

    if (isLoading) {
        return <div className="text-center p-8">Doğrulanıyor...</div>;
    }

    if (!isValidToken) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
                <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg text-center">
                    <h1 className="text-2xl font-bold text-red-600">Geçersiz Bağlantı</h1>
                    <p className="text-gray-600">Bu şifre sıfırlama bağlantısı geçersiz veya süresi dolmuş. Lütfen yeni bir tane talep edin.</p>
                    <Link to="/sifre-sifirla" className="inline-block mt-4 text-primary font-bold hover:underline">
                        Şifre Sıfırlama Sayfasına Dön
                    </Link>
                </div>
            </div>
        );
    }
    
    if (success) {
        return (
             <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
                <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg text-center">
                     <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h1 className="text-2xl font-bold text-gray-800">Başarılı!</h1>
                    <p className="text-gray-600">{success}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold text-center text-gray-800">Yeni Şifre Oluştur</h1>
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Yeni Şifre</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Yeni Şifre (Tekrar)</label>
                        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full p-3 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary" required />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <button type="submit" className="w-full py-3 mt-2 font-bold text-white bg-primary rounded-md hover:bg-blue-800 transition-colors">Şifreyi Güncelle</button>
                </form>
            </div>
        </div>
    );
};

export default SetNewPasswordPage;