

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TRABZON_DISTRICTS, CATEGORIES, SUB_SPECIALTIES } from '../constants';
import { useAuth } from '../components/AuthContext';
import { useArtisan } from '../context/ArtisanContext';
import { OnayDurumu, UserRole } from '../types';
import { uploadFile } from '../utils/storage';

const ArtisanRegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { addArtisan } = useArtisan();

    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    
    const [formData, setFormData] = useState({
        profilFoto: null as File | null,
        adSoyad: '',
        telefon: '',
        email: '',
        sifre: '',
        sifreTekrar: '',
        kategori: '',
        altUzmanliklar: [] as string[],
        ilceler: [] as string[],
        hakkinda: '',
        hizmetDetaylari: '',
        captcha: '',
    });

    const [availableSubSpecialties, setAvailableSubSpecialties] = useState<string[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [captchaNumbers, setCaptchaNumbers] = useState({ num1: 0, num2: 0 });

    const generateCaptcha = () => {
        setCaptchaNumbers({
            num1: Math.ceil(Math.random() * 9),
            num2: Math.ceil(Math.random() * 9),
        });
    };
    
    useEffect(() => {
        generateCaptcha();
    }, []);

    useEffect(() => {
        return () => {
            if (imagePreview && imagePreview.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);
    
    useEffect(() => {
        if (formData.kategori && SUB_SPECIALTIES[formData.kategori]) {
            setAvailableSubSpecialties(SUB_SPECIALTIES[formData.kategori]);
        } else {
            setAvailableSubSpecialties([]);
        }
        setFormData(prev => ({ ...prev, altUzmanliklar: [] }));
        if (errors.altUzmanliklar) {
            setErrors(prev => ({ ...prev, altUzmanliklar: '' }));
        }
    }, [formData.kategori]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const options = Array.from(e.target.selectedOptions, (option: HTMLOptionElement) => option.value);
        setFormData(prev => ({ ...prev, ilceler: options }));
         if (errors.ilceler) {
            setErrors(prev => ({ ...prev, ilceler: '' }));
        }
    };
    
    const handleSubSpecialtyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const options = Array.from(e.target.selectedOptions, (option: HTMLOptionElement) => option.value);
        setFormData(prev => ({ ...prev, altUzmanliklar: options }));
        if (errors.altUzmanliklar) {
            setErrors(prev => ({ ...prev, altUzmanliklar: '' }));
        }
    };

     const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (errors.profilFoto) setErrors(prev => ({ ...prev, profilFoto: '' }));
        if (!file) {
            setFormData(prev => ({ ...prev, profilFoto: null }));
            setImagePreview(null);
            return;
        }

        const allowedTypes = ['image/jpeg', 'image/png'];
        const maxSize = 2 * 1024 * 1024; // 2MB

        if (!allowedTypes.includes(file.type)) {
            setErrors(prev => ({ ...prev, profilFoto: 'Geçersiz dosya formatı. Lütfen JPEG veya PNG seçin.' }));
            setImagePreview(null);
            setFormData(prev => ({ ...prev, profilFoto: null }));
        } else if (file.size > maxSize) {
            setErrors(prev => ({ ...prev, profilFoto: 'Dosya boyutu 2MB\'den büyük olamaz.' }));
            setImagePreview(null);
            setFormData(prev => ({ ...prev, profilFoto: null }));
        } else {
            setFormData(prev => ({ ...prev, profilFoto: file }));
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        let isValid = true;
        
        if (!formData.profilFoto) { newErrors.profilFoto = 'Profil fotoğrafı zorunludur.'; isValid = false; }
        if (!formData.adSoyad.trim()) { newErrors.adSoyad = 'Ad Soyad zorunludur.'; isValid = false; }
        if (!formData.telefon) { newErrors.telefon = 'Telefon numarası zorunludur.'; isValid = false; } else if (!/^5[0-9]{9}$/.test(formData.telefon)) { newErrors.telefon = 'Geçersiz telefon numarası (Örn: 5321234567).'; isValid = false; }
        if (!formData.email) { newErrors.email = 'E-posta zorunludur.'; isValid = false; } else if (!/\S+@\S+\.\S+/.test(formData.email)) { newErrors.email = 'Geçersiz e-posta adresi.'; isValid = false; }
        if (!formData.sifre) { newErrors.sifre = 'Şifre zorunludur.'; isValid = false; } else if (formData.sifre.length < 6) { newErrors.sifre = 'Şifre en az 6 karakter olmalıdır.'; isValid = false; }
        if (!formData.sifreTekrar) { newErrors.sifreTekrar = 'Şifre tekrarı zorunludur.'; isValid = false; } else if (formData.sifre && formData.sifre !== formData.sifreTekrar) { newErrors.sifreTekrar = 'Şifreler eşleşmiyor.'; isValid = false; }
        if (!formData.kategori) { newErrors.kategori = 'Lütfen bir uzmanlık kategorisi seçin.'; isValid = false; }
        if (formData.kategori && formData.altUzmanliklar.length === 0) { newErrors.altUzmanliklar = 'Lütfen en az bir alt uzmanlık alanı seçin.'; isValid = false; }
        if (formData.ilceler.length === 0) { newErrors.ilceler = 'Lütfen en az bir ilçe seçin.'; isValid = false; }
        if (!formData.hakkinda.trim() || formData.hakkinda.length < 20) { newErrors.hakkinda = 'Hakkında alanı zorunludur ve en az 20 karakter olmalıdır.'; isValid = false; }
        if (!formData.hizmetDetaylari.trim() || formData.hizmetDetaylari.length < 20) { newErrors.hizmetDetaylari = 'Hizmet detayları zorunludur ve en az 20 karakter olmalıdır.'; isValid = false; }
        if (parseInt(formData.captcha, 10) !== captchaNumbers.num1 + captchaNumbers.num2) {
            newErrors.captcha = 'Güvenlik sorusunun cevabı yanlış.';
            isValid = false;
        }

        setErrors(newErrors);
        
        if (!isValid && newErrors.captcha) {
            generateCaptcha();
            setFormData(prev => ({ ...prev, captcha: '' }));
        }

        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        
        setIsLoading(true);

        try {
            if (!formData.profilFoto) throw new Error("Profil fotoğrafı eksik.");
            
            const photoURL = await uploadFile(formData.profilFoto, 'artisan_profiles');
            
            const newUser = await register({
                ad_soyad: formData.adSoyad,
                email: formData.email,
                sifre: formData.sifre,
                telefon: formData.telefon,
                profil_foto: photoURL,
            }, UserRole.Artisan);
            
            await addArtisan({
                kullanici_id: newUser.id,
                ad_soyad: formData.adSoyad,
                profil_foto: photoURL,
                hakkinda_metni: formData.hakkinda,
                hizmet_detaylari: formData.hizmetDetaylari,
                ana_kategori: formData.kategori,
                alt_uzmanliklar: formData.altUzmanliklar,
                hizmet_verilen_ilceler: formData.ilceler,
                onay_durumu: OnayDurumu.Beklemede,
                puan: 0,
                yorum_sayisi: 0,
                isVerified: false,
                galeri: [],
            });

            setIsSubmitted(true);

        } catch (error) {
            const message = error instanceof Error ? error.message : 'Bilinmeyen bir başvuru hatası oluştu.';
            setErrors(prev => ({ ...prev, general: message.includes("email-already-in-use") ? "Bu e-posta adresi zaten kayıtlı." : message }));
            generateCaptcha();
            setFormData(prev => ({ ...prev, captcha: '' }));
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass = (field: keyof typeof formData | 'altUzmanliklar' ) => `w-full p-3 border rounded-md focus:outline-none focus:ring-2 bg-slate-50 ${errors[field] ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`;

    return (
        <div className="bg-slate-50 py-12" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}>
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-xl">
                    {isSubmitted ? (
                        <div className="text-center py-8 px-4 animate-fade-in-down">
                            <svg className="mx-auto h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <h1 className="text-3xl font-bold text-primary mt-4">Başvurunuz İnceleniyor</h1>
                            <p className="text-gray-600 mt-2">Başvurunuz başarıyla alınmıştır. Yöneticilerimiz tarafından incelendikten sonra profiliniz aktif hale getirilecektir. Sabrınız için teşekkür ederiz.</p>
                            <button onClick={() => navigate('/')} className="mt-8 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-800 transition-colors">Ana Sayfaya Dön</button>
                        </div>
                    ) : (
                        <>
                            <h1 className="text-3xl font-bold text-center text-primary mb-2">Usta Olarak Başvur</h1>
                            <p className="text-center text-gray-600 mb-8">Platformumuza katılarak daha fazla müşteriye ulaşın.</p>
                            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                
                                <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-slate-50 rounded-lg border">
                                    <div className="flex-shrink-0">
                                        <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-dashed">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Profil Önizleme" className="w-full h-full object-cover" />
                                            ) : (
                                                 <span className="text-gray-500 text-center text-sm p-2">Profil Fotoğrafı</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex-1 w-full">
                                        <label htmlFor="profilFoto" className="block text-gray-700 font-semibold mb-2">Profil Fotoğrafı</label>
                                         <input type="file" id="profilFoto" name="profilFoto" onChange={handleProfilePhotoChange} accept="image/png, image/jpeg" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-light file:text-primary hover:file:bg-blue-200" />
                                        {errors.profilFoto && <p className="text-red-500 text-sm mt-1">{errors.profilFoto}</p>}
                                        <p className="text-xs text-gray-500 mt-1">PNG veya JPG, maks 2MB.</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="font-semibold text-gray-700">Ad Soyad</label>
                                        <input type="text" name="adSoyad" placeholder="Ad Soyad" value={formData.adSoyad} onChange={handleChange} className={inputClass('adSoyad')} />
                                        {errors.adSoyad && <p className="text-red-500 text-sm mt-1">{errors.adSoyad}</p>}
                                    </div>
                                     <div>
                                        <label className="font-semibold text-gray-700">Telefon</label>
                                        <input type="tel" name="telefon" placeholder="5xx..." value={formData.telefon} onChange={handleChange} className={inputClass('telefon')} maxLength={10} />
                                        {errors.telefon && <p className="text-red-500 text-sm mt-1">{errors.telefon}</p>}
                                    </div>
                                    <div>
                                        <label className="font-semibold text-gray-700">E-posta</label>
                                        <input type="email" name="email" placeholder="E-posta" value={formData.email} onChange={handleChange} className={inputClass('email')} />
                                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                    </div>
                                     <div>
                                        <label className="font-semibold text-gray-700">Şifre</label>
                                        <input type="password" name="sifre" placeholder="Şifre" value={formData.sifre} onChange={handleChange} className={inputClass('sifre')} />
                                        {errors.sifre && <p className="text-red-500 text-sm mt-1">{errors.sifre}</p>}
                                    </div>
                                     <div>
                                        <label className="font-semibold text-gray-700">Şifre Tekrar</label>
                                        <input type="password" name="sifreTekrar" placeholder="Şifre Tekrar" value={formData.sifreTekrar} onChange={handleChange} className={inputClass('sifreTekrar')} />
                                        {errors.sifreTekrar && <p className="text-red-500 text-sm mt-1">{errors.sifreTekrar}</p>}
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Uzmanlık Kategorisi</label>
                                    <select name="kategori" value={formData.kategori} onChange={handleChange} className={inputClass('kategori')}>
                                        <option value="">Seçiniz...</option>
                                        {CATEGORIES.map(cat => <option key={cat.slug} value={cat.name}>{cat.name}</option>)}
                                    </select>
                                    {errors.kategori && <p className="text-red-500 text-sm mt-1">{errors.kategori}</p>}
                                </div>

                                {availableSubSpecialties.length > 0 && (
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Alt Uzmanlık Alanları (Birden fazla seçebilirsiniz)</label>
                                        <select
                                            multiple
                                            name="altUzmanliklar"
                                            value={formData.altUzmanliklar}
                                            onChange={handleSubSpecialtyChange}
                                            className={`${inputClass('altUzmanliklar')} h-40`}
                                        >
                                            {availableSubSpecialties.map(sub => (
                                                <option key={sub} value={sub}>{sub}</option>
                                            ))}
                                        </select>
                                        {errors.altUzmanliklar && <p className="text-red-500 text-sm mt-1">{errors.altUzmanliklar}</p>}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Hizmet Verilecek İlçeler (Birden fazla seçebilirsiniz)</label>
                                    <select multiple value={formData.ilceler} onChange={handleMultiSelectChange} className={`${inputClass('ilceler')} h-40`}>
                                        {TRABZON_DISTRICTS.map(district => <option key={district} value={district}>{district}</option>)}
                                    </select>
                                    {errors.ilceler && <p className="text-red-500 text-sm mt-1">{errors.ilceler}</p>}
                                </div>
                                
                                <div>
                                     <label className="block text-gray-700 font-semibold mb-2">Hakkınızda (Kısa Tanıtım)</label>
                                     <textarea name="hakkinda" placeholder="Kendinizi ve tecrübelerinizi kısaca anlatın..." rows={3} value={formData.hakkinda} onChange={handleChange} className={inputClass('hakkinda')}></textarea>
                                     {errors.hakkinda && <p className="text-red-500 text-sm mt-1">{errors.hakkinda}</p>}
                                </div>

                                <div>
                                    <label htmlFor="hizmetDetaylari" className="block text-gray-700 font-semibold mb-2">Hizmet Detayları</label>
                                    <textarea
                                        id="hizmetDetaylari"
                                        name="hizmetDetaylari"
                                        value={formData.hizmetDetaylari}
                                        onChange={handleChange}
                                        placeholder="Sunduğunuz hizmetlerin detaylarını yazın. (Örn: Musluk tamiri, klozet montajı, su kaçağı tespiti...)"
                                        rows={4}
                                        className={inputClass('hizmetDetaylari')}
                                    ></textarea>
                                    {errors.hizmetDetaylari && <p className="text-red-500 text-sm mt-1">{errors.hizmetDetaylari}</p>}
                                </div>
                                
                                <div>
                                    <label className="font-semibold text-gray-700 flex items-center">
                                        Güvenlik Sorusu: <span className="text-primary font-bold ml-2">{captchaNumbers.num1} + {captchaNumbers.num2} = ?</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="captcha"
                                        placeholder="Cevap"
                                        value={formData.captcha}
                                        onChange={handleChange}
                                        className={inputClass('captcha')}
                                        required
                                    />
                                    {errors.captcha && <p className="text-red-500 text-sm mt-1">{errors.captcha}</p>}
                                </div>

                                {errors.general && <p className="text-red-500 text-sm mt-2 text-center bg-red-50 p-3 rounded-md">{errors.general}</p>}

                                <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold p-4 rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                                    {isLoading ? 'Başvuru Gönderiliyor...' : 'Başvuruyu Tamamla'}
                                </button>
                                <div className="text-center mt-4">
                                    <Link to="/giris" className="text-sm text-secondary hover:underline">Zaten bir hesabım var</Link>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArtisanRegisterPage;