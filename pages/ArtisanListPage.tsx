
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useArtisan } from '../context/ArtisanContext';
import { ArtisanProfile, OnayDurumu } from '../types';
import { TRABZON_DISTRICTS, CATEGORIES, SUB_SPECIALTIES, ShieldCheckIcon, ShieldAlertIcon } from '../constants';
import ArtisanCard from '../components/ArtisanCard';

const FilterAccordion: React.FC<{ title: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border-b last:border-b-0">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-4 text-left font-semibold text-slate-800 hover:text-primary transition-colors">
                <span>{title}</span>
                <svg className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                {children}
            </div>
        </div>
    );
};

const ArtisanListPage: React.FC = () => {
    const { category: categorySlug } = useParams<{ category: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const { artisans } = useArtisan();
    const navigate = useNavigate();

    const initialQuery = searchParams.get('q') || '';
    const initialDistrict = searchParams.get('ilce') || '';

    const [searchTerm, setSearchTerm] = useState(initialQuery);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSubSpecialties, setSelectedSubSpecialties] = useState<string[]>([]);
    const [selectedDistricts, setSelectedDistricts] = useState<string[]>(initialDistrict ? [initialDistrict] : []);
    const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
    const [sortBy, setSortBy] = useState('puan');

    useEffect(() => {
        if (categorySlug) {
            const category = CATEGORIES.find(c => c.slug === categorySlug);
            if (category) setSelectedCategories([category.name]);
        }
    }, [categorySlug]);
    
    useEffect(() => {
        const params = new URLSearchParams();
        if (searchTerm) params.set('q', searchTerm);
        if (selectedDistricts.length > 0) params.set('ilce', selectedDistricts.join(','));
        // We might want to add other filters to URL in the future
        navigate(`?${params.toString()}`, { replace: true });
    }, [searchTerm, selectedDistricts, navigate]);

    const activeFiltersCount = useMemo(() => {
        return selectedCategories.length + selectedSubSpecialties.length + selectedDistricts.length + (showVerifiedOnly ? 1 : 0);
    }, [selectedCategories, selectedSubSpecialties, selectedDistricts, showVerifiedOnly]);

    const clearAllFilters = () => {
        setSearchTerm('');
        setSelectedCategories([]);
        setSelectedSubSpecialties([]);
        setSelectedDistricts([]);
        setShowVerifiedOnly(false);
        setSortBy('puan');
        navigate('', { replace: true });
    };

    const removeCategory = (cat: string) => setSelectedCategories(p => p.filter(c => c !== cat));
    const removeSubSpecialty = (sub: string) => setSelectedSubSpecialties(p => p.filter(s => s !== sub));
    const removeDistrict = (dist: string) => setSelectedDistricts(p => p.filter(d => d !== dist));
    const removeVerified = () => setShowVerifiedOnly(false);

    const filteredArtisans = useMemo(() => {
        let result = artisans.filter(a => a.onay_durumu === OnayDurumu.Onaylandi);

        if (showVerifiedOnly) result = result.filter(artisan => artisan.isVerified);
        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            result = result.filter(a =>
                a.ad_soyad.toLowerCase().includes(lower) ||
                a.ana_kategori.toLowerCase().includes(lower) ||
                a.alt_uzmanliklar.some(sub => sub.toLowerCase().includes(lower))
            );
        }
        if (selectedCategories.length > 0) result = result.filter(a => selectedCategories.includes(a.ana_kategori));
        if (selectedDistricts.length > 0) result = result.filter(a => a.hizmet_verilen_ilceler.some(ilce => selectedDistricts.includes(ilce)));
        if (selectedSubSpecialties.length > 0) result = result.filter(a => a.alt_uzmanliklar.some(sub => selectedSubSpecialties.includes(sub)));

        if (sortBy === 'puan') result.sort((a, b) => b.puan - a.puan);
        else if (sortBy === 'yorum') result.sort((a, b) => b.yorum_sayisi - a.yorum_sayisi);

        return result;
    }, [searchTerm, selectedCategories, selectedDistricts, selectedSubSpecialties, showVerifiedOnly, sortBy, artisans]);

    const calculateCounts = (filterToExclude: 'category' | 'district' | 'sub') => {
        return (itemsToCount: readonly string[], groupBy: 'ana_kategori' | 'hizmet_verilen_ilceler' | 'alt_uzmanliklar') => {
             const counts: Record<string, number> = {};
             let baseArtisans = artisans.filter(a => a.onay_durumu === OnayDurumu.Onaylandi);

             if (showVerifiedOnly) baseArtisans = baseArtisans.filter(a => a.isVerified);
             if (searchTerm) {
                const lower = searchTerm.toLowerCase();
                baseArtisans = baseArtisans.filter(a => a.ad_soyad.toLowerCase().includes(lower) || a.ana_kategori.toLowerCase().includes(lower) || a.alt_uzmanliklar.some(sub => sub.toLowerCase().includes(lower)));
             }
             if (filterToExclude !== 'category' && selectedCategories.length > 0) baseArtisans = baseArtisans.filter(a => selectedCategories.includes(a.ana_kategori));
             if (filterToExclude !== 'district' && selectedDistricts.length > 0) baseArtisans = baseArtisans.filter(a => a.hizmet_verilen_ilceler.some(ilce => selectedDistricts.includes(ilce)));
             if (filterToExclude !== 'sub' && selectedSubSpecialties.length > 0) baseArtisans = baseArtisans.filter(a => a.alt_uzmanliklar.some(sub => selectedSubSpecialties.includes(sub)));
            
             itemsToCount.forEach(item => {
                 counts[item] = baseArtisans.filter(a => {
                    const artisanItems = a[groupBy];
                    if (Array.isArray(artisanItems)) return artisanItems.includes(item);
                    return artisanItems === item;
                 }).length;
             });

             return counts;
        };
    };

    const categoryCounts = useMemo(() => calculateCounts('category')(CATEGORIES.map(c => c.name), 'ana_kategori'), [artisans, searchTerm, selectedDistricts, selectedSubSpecialties, showVerifiedOnly]);
    const districtCounts = useMemo(() => calculateCounts('district')(TRABZON_DISTRICTS, 'hizmet_verilen_ilceler'), [artisans, searchTerm, selectedCategories, selectedSubSpecialties, showVerifiedOnly]);
    const availableSubSpecialties = useMemo(() => {
        let base = artisans.filter(a => a.onay_durumu === OnayDurumu.Onaylandi);
        if (selectedCategories.length > 0) base = base.filter(a => selectedCategories.includes(a.ana_kategori));
        const subSpecialties = base.flatMap(artisan => artisan.alt_uzmanliklar);
        return Array.from(new Set(subSpecialties)).sort();
    }, [artisans, selectedCategories]);
    const subSpecialtyCounts = useMemo(() => calculateCounts('sub')(availableSubSpecialties, 'alt_uzmanliklar'), [availableSubSpecialties, artisans, searchTerm, selectedCategories, selectedDistricts, showVerifiedOnly]);

    const verifiedArtisansCount = useMemo(() => {
        let result = artisans.filter(a => a.onay_durumu === OnayDurumu.Onaylandi);

        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            result = result.filter(a =>
                a.ad_soyad.toLowerCase().includes(lower) ||
                a.ana_kategori.toLowerCase().includes(lower) ||
                a.alt_uzmanliklar.some(sub => sub.toLowerCase().includes(lower))
            );
        }
        if (selectedCategories.length > 0) result = result.filter(a => selectedCategories.includes(a.ana_kategori));
        if (selectedDistricts.length > 0) result = result.filter(a => a.hizmet_verilen_ilceler.some(ilce => selectedDistricts.includes(ilce)));
        if (selectedSubSpecialties.length > 0) result = result.filter(a => a.alt_uzmanliklar.some(sub => selectedSubSpecialties.includes(sub)));
        
        return result.filter(artisan => artisan.isVerified).length;
    }, [searchTerm, selectedCategories, selectedDistricts, selectedSubSpecialties, artisans]);

    const handleCheckboxChange = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setter(prev => checked ? [...prev, name] : prev.filter(item => item !== name));
    };

    const FilterCheckbox: React.FC<{ name: string; checked: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; count: number }> = ({ name, checked, onChange, count }) => (
        <label className={`flex items-center justify-between cursor-pointer p-2 rounded-md transition-colors ${count === 0 && !checked ? 'text-slate-400 cursor-not-allowed' : 'hover:bg-slate-100'}`}>
            <span className="flex items-center">
                <input type="checkbox" name={name} checked={checked} onChange={onChange} disabled={count === 0 && !checked} className="h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary disabled:opacity-50"/>
                <span className="ml-3 text-sm">{name}</span>
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${checked ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>{count}</span>
        </label>
    );

    const ActiveFilterTag: React.FC<{ onRemove: () => void; children: React.ReactNode }> = ({ onRemove, children }) => (
        <span className="flex items-center bg-primary-light text-primary text-sm font-semibold pl-3 pr-2 py-1 rounded-full">
            {children}
            <button onClick={onRemove} className="ml-2 text-primary hover:bg-slate-300 rounded-full p-0.5">&times;</button>
        </span>
    );
    
    return (
        <div className="container mx-auto px-6 py-8">
            <div className="grid lg:grid-cols-4 gap-8 items-start">
                <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit sticky top-24">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Filtrele</h3>
                        {activeFiltersCount > 0 && <button onClick={clearAllFilters} className="text-sm font-semibold text-primary hover:underline">Temizle</button>}
                    </div>
                    
                    <FilterAccordion title="Sadece Doğrulanmış Ustalar" defaultOpen>
                         <label className="flex items-center justify-between font-semibold cursor-pointer p-2 rounded-md hover:bg-slate-100">
                            <span className="flex items-center">
                                <input type="checkbox" checked={showVerifiedOnly} onChange={(e) => setShowVerifiedOnly(e.target.checked)} className="h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary"/>
                                <ShieldCheckIcon className="h-5 w-5 text-green-500 ml-2" />
                                <span className="ml-1 text-gray-700">Sadece Doğrulanmış</span>
                            </span>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${showVerifiedOnly ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                                {verifiedArtisansCount}
                            </span>
                        </label>
                        <div className="text-xs text-slate-500 mt-2 pl-9 space-y-1">
                            <div className="flex items-center"><ShieldCheckIcon className="h-4 w-4 text-green-500 mr-1.5 flex-shrink-0"/> Profil bilgileri kontrol edilmiştir.</div>
                            <div className="flex items-center"><ShieldAlertIcon className="h-4 w-4 text-slate-400 mr-1.5 flex-shrink-0"/> Standart üyedir.</div>
                        </div>
                    </FilterAccordion>

                    <FilterAccordion title="Usta Kategorisi" defaultOpen>
                        <div className="space-y-1 max-h-60 overflow-y-auto">
                            {CATEGORIES.map(c => <FilterCheckbox key={c.slug} name={c.name} checked={selectedCategories.includes(c.name)} onChange={handleCheckboxChange(setSelectedCategories)} count={categoryCounts[c.name] || 0} />)}
                        </div>
                    </FilterAccordion>

                    {availableSubSpecialties.length > 0 && (
                         <FilterAccordion title="Alt Uzmanlıklar">
                            <div className="space-y-1 max-h-60 overflow-y-auto">
                                {availableSubSpecialties.map(sub => <FilterCheckbox key={sub} name={sub} checked={selectedSubSpecialties.includes(sub)} onChange={handleCheckboxChange(setSelectedSubSpecialties)} count={subSpecialtyCounts[sub] || 0} />)}
                            </div>
                        </FilterAccordion>
                    )}
                    
                    <FilterAccordion title="İlçe">
                        <div className="space-y-1 max-h-60 overflow-y-auto">
                           {TRABZON_DISTRICTS.map(d => <FilterCheckbox key={d} name={d} checked={selectedDistricts.includes(d)} onChange={handleCheckboxChange(setSelectedDistricts)} count={districtCounts[d] || 0} />)}
                        </div>
                    </FilterAccordion>
                </aside>

                <main className="lg:col-span-3">
                    <div className="mb-6 relative">
                        <input
                            type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Usta, hizmet veya kategori ara... (örn: priz takma)"
                            className="w-full p-4 pl-12 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary shadow-sm"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>

                    <div className="flex justify-between items-center mb-4 min-h-[40px]">
                        <div className="flex flex-wrap gap-2 items-center">
                            {showVerifiedOnly && <ActiveFilterTag onRemove={removeVerified}><ShieldCheckIcon className="h-4 w-4 mr-1"/>Doğrulanmış</ActiveFilterTag>}
                            {selectedCategories.map(c => <ActiveFilterTag key={c} onRemove={() => removeCategory(c)}>{c}</ActiveFilterTag>)}
                            {selectedSubSpecialties.map(s => <ActiveFilterTag key={s} onRemove={() => removeSubSpecialty(s)}>{s}</ActiveFilterTag>)}
                            {selectedDistricts.map(d => <ActiveFilterTag key={d} onRemove={() => removeDistrict(d)}>{d}</ActiveFilterTag>)}
                        </div>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm bg-white">
                            <option value="puan">Puana Göre Sırala</option>
                            <option value="yorum">Yorum Sayısına Göre Sırala</option>
                        </select>
                    </div>

                    <h2 className="text-2xl font-bold mb-4">{filteredArtisans.length} Usta Bulundu</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredArtisans.length > 0 ? (
                            filteredArtisans.map(artisan => <ArtisanCard key={artisan.id} artisan={artisan} />)
                        ) : (
                            <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md text-center text-gray-600">
                                <h3 className="text-xl font-semibold">Sonuç Bulunamadı</h3>
                                <p>Filtre kriterlerinize uygun usta bulunamadı. Lütfen filtrelerinizi değiştirip tekrar deneyin.</p>
                                <button onClick={clearAllFilters} className="mt-4 bg-primary text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors">Filtreleri Temizle</button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ArtisanListPage;
