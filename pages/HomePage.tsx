


import React, { useMemo, useState, useEffect, useRef } from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link, useNavigate } from 'react-router-dom';
import { TRABZON_DISTRICTS, CATEGORIES, ShieldCheckIcon, UsersIcon, BuildingIcon, SearchIcon, HandshakeIcon, StarReviewIcon } from '../constants';
import { useArtisan } from '../context/ArtisanContext';
import ArtisanCard from '../components/ArtisanCard';
import { OnayDurumu, JobPosting, ArtisanProfile } from '../types';
import { useJobPosting } from '../context/JobPostingContext';
import JobPostingCard from '../components/JobPostingCard';
import JobDetailsModal from '../components/JobDetailsModal';

// Reusable hook to detect when an element is in the viewport
const useInView = (options: IntersectionObserverInit & { triggerOnce?: boolean } = { threshold: 0.2, triggerOnce: true }) => {
    const ref = useRef<HTMLElement | null>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                if (options.triggerOnce) {
                    observer.unobserve(element);
                }
            }
        }, options);

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [options]);

    return [ref, isInView];
};


const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const { artisans } = useArtisan();
    const { jobPostings } = useJobPosting();
    const [selectedPosting, setSelectedPosting] = useState<JobPosting | null>(null);

    // State for live search
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<{ artisans: ArtisanProfile[], categories: typeof CATEGORIES }>({ artisans: [], categories: [] });
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const searchWrapperRef = useRef<HTMLFormElement>(null);

    // Refs for scroll animations
    const [whyUsRef, whyUsVisible] = useInView();
    const [categoriesRef, categoriesVisible] = useInView();
    const [howItWorksRef, howItWorksVisible] = useInView();
    const [beeSectionRef, beeSectionVisible] = useInView();
    const [artisansRef, artisansVisible] = useInView();
    const [jobsRef, jobsVisible] = useInView();


    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const query = formData.get('query') as string;
        const district = formData.get('district') as string;

        const searchParams = new URLSearchParams();
        if (query) searchParams.set('q', query);
        if (district) searchParams.set('ilce', district);
        
        navigate(`/ustalar?${searchParams.toString()}`);
    }

    // Effect for live search filtering
    useEffect(() => {
        if (searchQuery.length > 1) {
            const lowercasedQuery = searchQuery.toLowerCase();
            const filteredArtisans = artisans
                .filter(a => a.onay_durumu === OnayDurumu.Onaylandi && a.ad_soyad.toLowerCase().includes(lowercasedQuery))
                .slice(0, 3); // Limit to 3 artisans
            const filteredCategories = CATEGORIES
                .filter(c => c.name.toLowerCase().includes(lowercasedQuery))
                .slice(0, 3); // Limit to 3 categories
            setSearchResults({ artisans: filteredArtisans, categories: filteredCategories });
        } else {
            setSearchResults({ artisans: [], categories: [] });
        }
    }, [searchQuery, artisans]);

    // Effect to handle clicks outside the search box to close it
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
                setIsSearchFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
    const featuredArtisans = artisans
        .filter(a => a.onay_durumu === OnayDurumu.Onaylandi)
        .sort((a, b) => b.puan - a.puan)
        .slice(0, 4);

    const recentJobPostings = useMemo(() => {
        return jobPostings
            .filter(p => p.durum === 'aktif')
            .sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime())
            .slice(0, 2);
    }, [jobPostings]);

    // FIX: Changed postingId parameter from number to string to match the data type.
    const handleBid = (postingId: string) => {
        navigate(`/is-ilani/${postingId}`);
    };

    const hasSearchResults = searchResults.artisans.length > 0 || searchResults.categories.length > 0;

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-cover bg-center h-[550px] text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629319349897-1510af8a262c?q=80&w=1920&auto=format&fit=crop')" }}>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-slate-900/50"></div>
                <div className="relative h-full flex flex-col justify-center items-center text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight opacity-0 animate-fade-in-down" style={{ animationDelay: '100ms'}}>Trabzon'un Usta Eli, <br/>Bir Tıkla Kapınızda.</h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl text-slate-200 opacity-0 animate-fade-in-down" style={{ animationDelay: '300ms'}}>Güvenilir ve doğrulanmış yerel ustalardan hizmet alın. Projenizi bugün başlatın.</p>
                    <form ref={searchWrapperRef} onSubmit={handleSearch} className="w-full max-w-3xl relative opacity-0 animate-fade-in-down" style={{ animationDelay: '500ms'}}>
                        <div className="bg-white p-3 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2">
                            <div className="relative flex-grow">
                                <SearchIcon className="h-6 w-6 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    name="query"
                                    placeholder="Hizmet veya usta ara..."
                                    className="w-full p-3.5 pl-14 text-slate-800 bg-slate-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary border border-slate-100"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchFocused(true)}
                                    autoComplete="off"
                                />
                            </div>
                            <select name="district" className="p-3.5 text-slate-700 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary md:max-w-[200px]">
                                <option value="">Tüm İlçeler</option>
                                {TRABZON_DISTRICTS.map(ilce => <option key={ilce} value={ilce}>{ilce}</option>)}
                            </select>
                            <button type="submit" className="bg-accent text-white font-bold p-3.5 px-8 rounded-lg hover:bg-orange-600 transition-all duration-300 shadow hover:shadow-lg">
                                Bul
                            </button>
                        </div>
                        
                        {/* Live Search Results Dropdown */}
                        {isSearchFocused && hasSearchResults && (
                           <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-10 text-left animate-fade-in-down">
                               <div className="p-4 space-y-4">
                                   {searchResults.artisans.length > 0 && (
                                       <div>
                                           <h4 className="font-bold text-slate-600 px-2 mb-2">Ustalar</h4>
                                           <ul className="space-y-1">
                                               {searchResults.artisans.map(artisan => (
                                                   <li key={artisan.id}>
                                                       <Link to={`/usta/${artisan.id}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-100 transition-colors">
                                                            <img src={artisan.profil_foto} alt={artisan.ad_soyad} className="w-8 h-8 rounded-full object-cover"/>
                                                            <span className="text-slate-800 font-medium">{artisan.ad_soyad}</span>
                                                       </Link>
                                                   </li>
                                               ))}
                                           </ul>
                                       </div>
                                   )}
                                   {searchResults.categories.length > 0 && (
                                       <div>
                                           <h4 className="font-bold text-slate-600 px-2 mb-2">Kategoriler</h4>
                                            <ul className="space-y-1">
                                               {searchResults.categories.map(category => (
                                                   <li key={category.slug}>
                                                       <Link to={`/ustalar/${category.slug}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-100 transition-colors">
                                                            <category.icon className="w-6 h-6 text-slate-500"/>
                                                            <span className="text-slate-800 font-medium">{category.name}</span>
                                                       </Link>
                                                   </li>
                                               ))}
                                           </ul>
                                       </div>
                                   )}
                               </div>
                           </div>
                        )}
                    </form>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section ref={whyUsRef as React.RefObject<HTMLElement>} className="py-20 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className={`text-3xl font-bold text-slate-800 mb-4 opacity-0 ${whyUsVisible && 'animate-fade-in-up'}`}>Neden Trabzonİmece?</h2>
                    <p className={`text-slate-500 mb-12 max-w-2xl mx-auto opacity-0 ${whyUsVisible && 'animate-fade-in-up'}`} style={{animationDelay: '150ms'}}>İşlerinizi halletmenin en güvenilir ve kolay yolu. Şehrimizdeki en iyi ustalara ulaşın, kaliteli hizmetin keyfini çıkarın.</p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className={`p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 opacity-0 ${whyUsVisible && 'animate-fade-in-up'}`} style={{animationDelay: '300ms'}}>
                            <div className="inline-block p-4 bg-primary-light rounded-full mb-4">
                                <ShieldCheckIcon className="h-8 w-8 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Doğrulanmış Ustalar</h3>
                            <p className="text-slate-600">Platformumuzdaki tüm ustalar, size güvenilir hizmet sunmak için özenle seçilir ve doğrulanır.</p>
                        </div>
                         <div className={`p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 opacity-0 ${whyUsVisible && 'animate-fade-in-up'}`} style={{animationDelay: '400ms'}}>
                            <div className="inline-block p-4 bg-primary-light rounded-full mb-4">
                                <UsersIcon className="h-8 w-8 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Şeffaf Değerlendirmeler</h3>
                            <p className="text-slate-600">Gerçek müşteri yorumları ve puanları ile kendinize en uygun ustayı kolayca seçin.</p>
                        </div>
                         <div className={`p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 opacity-0 ${whyUsVisible && 'animate-fade-in-up'}`} style={{animationDelay: '500ms'}}>
                            <div className="inline-block p-4 bg-primary-light rounded-full mb-4">
                                <BuildingIcon className="h-8 w-8 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Yerel Ekonomiye Destek</h3>
                            <p className="text-slate-600">Hizmet alarak Trabzon'un yerel zanaatkarlarını ve esnafını destekleyin, şehrimize katkıda bulunun.</p>
                        </div>
                    </div>
                </div>
            </section>

             {/* Categories Section */}
            <section ref={categoriesRef as React.RefObject<HTMLElement>} className="py-20 bg-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className={`text-3xl font-bold text-slate-800 mb-2 opacity-0 ${categoriesVisible && 'animate-fade-in-up'}`}>İşinize Uygun Ustayı Bulun</h2>
                    <p className={`text-slate-500 mb-12 opacity-0 ${categoriesVisible && 'animate-fade-in-up'}`} style={{animationDelay: '150ms'}}>En çok aranan usta kategorilerine göz atın.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {CATEGORIES.slice(0, 12).map((category, index) => (
                            <Link 
                                to={`/ustalar/${category.slug}`} 
                                key={category.slug} 
                                className={`group flex flex-col items-center p-6 bg-white rounded-xl hover:shadow-xl hover:bg-primary hover:-translate-y-2 transition-all duration-300 border border-slate-100 opacity-0 ${categoriesVisible && 'animate-fade-in-up'}`}
                                style={{animationDelay: `${100 + index * 50}ms`}}
                            >
                                <div className="bg-slate-100 p-4 rounded-full mb-4 shadow-sm group-hover:bg-white transition-colors duration-300">
                                    <category.icon className="h-10 w-10 text-primary group-hover:text-secondary transition-colors duration-300" />
                                </div>
                                <h3 className="font-semibold text-slate-700 group-hover:text-white transition-colors duration-300 text-center">{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section ref={howItWorksRef as React.RefObject<HTMLElement>} className="py-20 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className={`text-3xl font-bold text-slate-800 mb-2 opacity-0 ${howItWorksVisible && 'animate-fade-in-up'}`}>Sadece 3 Adımda İşinizi Halledin</h2>
                    <p className={`text-slate-500 mb-16 max-w-2xl mx-auto opacity-0 ${howItWorksVisible && 'animate-fade-in-up'}`} style={{animationDelay: '150ms'}}>Platformumuz, doğru ustayı bulma sürecini sizin için basit ve şeffaf hale getirir.</p>
                    <div className="grid md:grid-cols-3 gap-8 items-start relative">
                        <div className="hidden md:block absolute top-10 left-0 w-full h-px">
                            <svg width="100%" height="2"><line x1="0" y1="1" x2="100%" y2="1" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 8"/></svg>
                        </div>
                        <div className={`relative flex flex-col items-center p-4 z-10 opacity-0 ${howItWorksVisible && 'animate-fade-in-up'}`} style={{animationDelay: '300ms'}}>
                            <div className="bg-white text-primary w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-slate-50">
                                <SearchIcon className="w-10 h-10"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">1. İlan Ver veya Usta Ara</h3>
                            <p className="text-slate-600">İhtiyacınızı anlatan bir iş ilanı oluşturun veya aradığınız kategorideki ustalaları keşfedin.</p>
                        </div>
                        <div className={`relative flex flex-col items-center p-4 z-10 opacity-0 ${howItWorksVisible && 'animate-fade-in-up'}`} style={{animationDelay: '400ms'}}>
                            <div className="bg-white text-primary w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-slate-50">
                                <HandshakeIcon className="w-10 h-10"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">2. Teklifleri Değerlendir</h3>
                            <p className="text-slate-600">İlanınıza gelen teklifleri karşılaştırın, usta profillerini inceleyin ve en uygununu seçin.</p>
                        </div>
                        <div className={`relative flex flex-col items-center p-4 z-10 opacity-0 ${howItWorksVisible && 'animate-fade-in-up'}`} style={{animationDelay: '500ms'}}>
                            <div className="bg-white text-primary w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-slate-50">
                                <StarReviewIcon className="w-10 h-10"/>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">3. İşi Yaptır ve Puanla</h3>
                            <p className="text-slate-600">Anlaştığınız usta işinizi yapsın. Hizmet sonrası deneyiminizi puanlayarak topluluğa katkı sağlayın.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bee Section */}
            <section ref={beeSectionRef as React.RefObject<HTMLElement>} className="py-20 bg-amber-50 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className={`md:w-2/5 transition-all duration-700 ease-out ${beeSectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                            <img 
                                src="https://images.unsplash.com/photo-1599409831032-96536a00c6a5?q=80&w=1287&auto=format&fit=crop" 
                                alt="Çiçek üzerinde polen toplayan çalışkan bir arı" 
                                className="rounded-xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className={`md:w-3/5 text-center md:text-left transition-all duration-700 ease-out delay-200 ${beeSectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                                <span className="text-amber-600">Arılar</span> Gibi Çalışkan, Topluluk İçin Buradayız
                            </h2>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Tıpkı arıların ekosistemimiz için yorulmadan çalışması gibi, Trabzon'un usta zanaatkarları da şehrimizin yaşam kalitesini artırmak için didiniyor. Her bir usta, topluluğumuzun bir parçası olarak, bilgi ve becerisiyle değer katıyor. Trabzonİmece olarak, bu çalışkan arıları destekliyor ve onların değerli hizmetlerini sizlerle buluşturuyoruz.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Artisans Section */}
            <section ref={artisansRef as React.RefObject<HTMLElement>} className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className={`text-3xl font-bold text-slate-800 mb-12 text-center opacity-0 ${artisansVisible && 'animate-fade-in-up'}`}>En Yüksek Puanlı Ustalarımız</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredArtisans.map((artisan, index) => (
                            <div key={artisan.id} className={`opacity-0 ${artisansVisible && 'animate-fade-in-up'}`} style={{animationDelay: `${150 + index * 100}ms`}}>
                                <ArtisanCard artisan={artisan} />
                            </div>
                        ))}
                    </div>
                    <div className={`text-center mt-12 opacity-0 ${artisansVisible && 'animate-fade-in-up'}`} style={{animationDelay: '550ms'}}>
                        <Link to="/ustalar" className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                            Tüm Ustaları Gör →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Recent Job Postings Section */}
            <section ref={jobsRef as React.RefObject<HTMLElement>} className="py-20 bg-slate-50">
                <div className="container mx-auto px-6">
                    <h2 className={`text-3xl font-bold text-slate-800 mb-12 text-center opacity-0 ${jobsVisible && 'animate-fade-in-up'}`}>Son Eklenen İş İlanları</h2>
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {recentJobPostings.map((posting, index) => (
                             <div key={posting.id} className={`opacity-0 ${jobsVisible && 'animate-fade-in-up'}`} style={{animationDelay: `${150 + index * 100}ms`}}>
                                <JobPostingCard posting={posting} onQuickView={setSelectedPosting} />
                            </div>
                        ))}
                    </div>
                     <div className={`text-center mt-12 opacity-0 ${jobsVisible && 'animate-fade-in-up'}`} style={{animationDelay: '350ms'}}>
                        <Link to="/is-ilanlari" className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                            Tüm İş İlanlarını Gör →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary to-secondary text-white">
                <div className="container mx-auto px-6 py-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Projenize Başlamaya Hazır mısınız?</h2>
                    <p className="text-slate-300 mb-8 max-w-xl mx-auto">İster bir iş ilanı oluşturun, ister Trabzon'un en iyi ustalarından biri olarak topluluğumuza katılın.</p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link to="/ilan-ver" className="bg-accent text-white font-bold px-8 py-3 rounded-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto">
                            Ücretsiz İş İlanı Ver
                        </Link>
                         <Link to="/usta-kayit" className="bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-slate-200 transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto">
                            Usta Olarak Katıl
                        </Link>
                    </div>
                </div>
            </section>
             <JobDetailsModal
                posting={selectedPosting}
                onClose={() => setSelectedPosting(null)}
                onBid={handleBid}
            />
        </div>
    );
};

export default HomePage;