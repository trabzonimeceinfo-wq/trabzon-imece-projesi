


import React, { useState } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useJobPosting } from '../context/JobPostingContext';
import { TRABZON_DISTRICTS, CATEGORIES } from '../constants';

const CreateJobPostingPage: React.FC = () => {
    const { user } = useAuth();
    const { addJobPosting } = useJobPosting();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        baslik: '',
        kategori: '',
        ilce: '',
        aciklama: '',
    });

    const [errors, setErrors] = useState({
        baslik: '',
        kategori: '',
        ilce: '',
        aciklama: '',
    });
    
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Note: The top-level user check has been removed.
    // The ProtectedRoute component now handles this authorization logic.
    // This component will only render if the user is a logged-in customer.

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({...prev, [name]: ''}));
        }
    };
    
    const validate = () => {
        const newErrors = { baslik: '', kategori: '', ilce: '', aciklama: '' };
        let isValid = true;

        if (!formData.baslik.trim()) {
            newErrors.baslik = 'İlan başlığı zorunludur.';
            isValid = false;
        }
        if (!formData.kategori) {
            newErrors.kategori = 'Lütfen bir kategori seçin.';
            isValid = false;
        }
        if (!formData.ilce) {
            newErrors.ilce = 'Lütfen bir ilçe seçin.';
            isValid = false;
        }
        if (formData.aciklama.trim().length < 20) {
            newErrors.aciklama = 'Açıklama en az 20 karakter olmalıdır.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate() && user) {
            setIsLoading(true);
            try {
                const posterName = user.ad_soyad.split(' ');
                const formattedName = `${posterName[0]} ${posterName.length > 1 ? posterName[posterName.length - 1].charAt(0) + '.' : ''}`;

                await addJobPosting({
                    ...formData,
                    musteri_id: user.id,
                    musteri_adi: formattedName,
                });
                setIsSubmitted(true);
                setTimeout(() => {
                    navigate('/panel');
                }, 3000);
            } catch (error) {
                console.error("Failed to create job posting:", error);
                // Optionally show an error message to the user
            } finally {
                setIsLoading(false);
            }
        }
    };
    
    if (isSubmitted) {
         return (
            <div className="flex items-center justify-center min-h-[60vh] py-12 px-4">
                 <div className="w-full max-w-lg p-8 space-y-4 bg-white rounded-lg shadow-xl text-center">
                    <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h1 className="text-2xl font-bold text-gray-800">İlanınız Başarıyla Oluşturuldu!</h1>
                    <p className="text-gray-600">İlanınız artık "İş İlanları" sayfasında listeleniyor. Ustalar kısa süre içinde size ulaşacaktır. Şimdi panele yönlendiriliyorsunuz.</p>
                </div>
            </div>
        );
    }
    
    const inputClass = (field: keyof typeof errors) => `w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${errors[field] ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`;


    return (
        <div className="bg-gray-100 py-12">
            <div className="container mx-auto px-6">
                <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
                    <h1 className="text-3xl font-bold text-center text-primary mb-2">İş İlanı Oluştur</h1>
                    <p className="text-center text-gray-600 mb-8">İhtiyacınız olan işi detaylandırın, Trabzon'un en iyi ustaları size ulaşsın.</p>
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                        <div>
                            <label htmlFor="baslik" className="block text-gray-700 font-semibold mb-2">İlan Başlığı</label>
                            <input type="text" id="baslik" name="baslik" value={formData.baslik} onChange={handleChange} placeholder="Örn: Mutfak Musluğu Tamiri" className={inputClass('baslik')} />
                            {errors.baslik && <p className="text-red-500 text-sm mt-1">{errors.baslik}</p>}
                        </div>

                         <div className="grid md:grid-cols-2 gap-6">
                             <div>
                                <label htmlFor="kategori" className="block text-gray-700 font-semibold mb-2">Kategori</label>
                                <select id="kategori" name="kategori" value={formData.kategori} onChange={handleChange} className={inputClass('kategori')}>
                                    <option value="">Kategori Seçin...</option>
                                    {CATEGORIES.map(cat => <option key={cat.slug} value={cat.name}>{cat.name}</option>)}
                                </select>
                                {errors.kategori && <p className="text-red-500 text-sm mt-1">{errors.kategori}</p>}
                            </div>
                            <div>
                                <label htmlFor="ilce" className="block text-gray-700 font-semibold mb-2">İlçe</label>
                                <select id="ilce" name="ilce" value={formData.ilce} onChange={handleChange} className={inputClass('ilce')}>
                                    <option value="">İlçe Seçin...</option>
                                    {TRABZON_DISTRICTS.map(district => <option key={district} value={district}>{district}</option>)}
                                </select>
                                {errors.ilce && <p className="text-red-500 text-sm mt-1">{errors.ilce}</p>}
                            </div>
                        </div>
                        
                        <div>
                             <label htmlFor="aciklama" className="block text-gray-700 font-semibold mb-2">İşin Detaylı Açıklaması</label>
                             <textarea id="aciklama" name="aciklama" value={formData.aciklama} onChange={handleChange} placeholder="İşle ilgili tüm detayları buraya yazın. Marka, model, ölçü gibi bilgiler vermeniz doğru usta ve fiyat almanız için önemlidir." rows={5} className={inputClass('aciklama')}></textarea>
                             {errors.aciklama && <p className="text-red-500 text-sm mt-1">{errors.aciklama}</p>}
                        </div>

                        <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold p-4 rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                            {isLoading ? 'Yayınlanıyor...' : 'İlanı Yayınla'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateJobPostingPage;