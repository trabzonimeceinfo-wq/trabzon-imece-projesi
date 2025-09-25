

import React, { useState, useEffect, useMemo } from 'react';
import { useJobPosting } from '../context/JobPostingContext';
import { JobPosting } from '../types';
import { TRABZON_DISTRICTS, CATEGORIES } from '../constants';
import JobPostingCard from '../components/JobPostingCard';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link, useNavigate } from 'react-router-dom';
import JobDetailsModal from '../components/JobDetailsModal';

const JobPostingListPage: React.FC = () => {
  const [filteredPostings, setFilteredPostings] = useState<JobPosting[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'aktif' | 'tamamlandı' | 'all'>('aktif');
  const [selectedPosting, setSelectedPosting] = useState<JobPosting | null>(null);
  const navigate = useNavigate();
  const { jobPostings: allJobPostings } = useJobPosting();

  const jobPostings = useMemo(() => {
    return [...allJobPostings]
      .sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime());
  }, [allJobPostings]);


  useEffect(() => {
    let result = [...jobPostings];

    // Filter by status
    if (selectedStatus !== 'all') {
      result = result.filter(posting => posting.durum === selectedStatus);
    }

    // Filter by search term
    if (searchTerm.trim()) {
        const lowercasedQuery = searchTerm.toLowerCase();
        result = result.filter(posting =>
            posting.baslik.toLowerCase().includes(lowercasedQuery) ||
            posting.aciklama.toLowerCase().includes(lowercasedQuery)
        );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      result = result.filter(posting => selectedCategories.includes(posting.kategori));
    }

    // Filter by districts
    if (selectedDistricts.length > 0) {
      result = result.filter(posting => selectedDistricts.includes(posting.ilce));
    }

    setFilteredPostings(result);
  }, [selectedCategories, selectedDistricts, jobPostings, searchTerm, selectedStatus]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setSelectedCategories(prev =>
      checked ? [...prev, name] : prev.filter(c => c !== name)
    );
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setSelectedDistricts(prev =>
      checked ? [...prev, name] : prev.filter(d => d !== name)
    );
  };

  // FIX: Changed postingId parameter from number to string to match the data type.
  const handleBid = (postingId: string) => {
      navigate(`/is-ilani/${postingId}`);
  };
  
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">İş İlanları</h1>
        <p className="text-gray-600 mt-2">Trabzon'daki ustalar için güncel iş fırsatlarını keşfedin.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Panel */}
        <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
          <h3 className="text-xl font-bold mb-4">Filtrele</h3>

          <div className="mb-6">
            <h4 className="font-semibold mb-2">Kategori</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {CATEGORIES.map(category => (
                <label key={category.slug} className="flex items-center">
                  <input type="checkbox" name={category.name} checked={selectedCategories.includes(category.name)} onChange={handleCategoryChange} className="h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary" />
                  <span className="ml-2 text-gray-700">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold mb-2">İlçe</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {TRABZON_DISTRICTS.map(district => (
                <label key={district} className="flex items-center">
                  <input type="checkbox" name={district} checked={selectedDistricts.includes(district)} onChange={handleDistrictChange} className="h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary" />
                  <span className="ml-2 text-gray-700">{district}</span>
                </label>
              ))}
            </div>
          </div>
          
           <div className="border-t pt-4 mt-4">
            <h4 className="font-semibold mb-2">İlan Durumu</h4>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="status" value="aktif" checked={selectedStatus === 'aktif'} onChange={(e) => setSelectedStatus(e.target.value as any)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300"/>
                <span className="ml-2 text-gray-700">Aktif</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="status" value="tamamlandı" checked={selectedStatus === 'tamamlandı'} onChange={(e) => setSelectedStatus(e.target.value as any)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300"/>
                <span className="ml-2 text-gray-700">Tamamlandı</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="status" value="all" checked={selectedStatus === 'all'} onChange={(e) => setSelectedStatus(e.target.value as any)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300"/>
                <span className="ml-2 text-gray-700">Tümü</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Results */}
        <main className="lg:col-span-3">
          <div className="mb-6">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="İlan başlığı veya açıklamada ara..."
                className="w-full p-3 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-lg mb-6 flex justify-between items-center">
             <p className="font-semibold">Bir iş yaptırmak mı istiyorsunuz?</p>
             <Link to="/ilan-ver" className="bg-accent text-white font-bold px-6 py-2 rounded-md hover:bg-orange-600 transition-colors whitespace-nowrap">
                Ücretsiz İlan Ver
            </Link>
          </div>
          <h2 className="text-2xl font-bold mb-4">
            {filteredPostings.length} İş İlanı Bulundu
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredPostings.length > 0 ? (
              filteredPostings.map(posting => <JobPostingCard key={posting.id} posting={posting} onQuickView={setSelectedPosting} />)
            ) : (
              <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md text-center text-gray-600">
                <h3 className="text-xl font-semibold">Sonuç Bulunamadı</h3>
                <p>Filtre kriterlerinize uygun iş ilanı bulunamadı.</p>
              </div>
            )}
          </div>
        </main>
      </div>
       <JobDetailsModal
        posting={selectedPosting}
        onClose={() => setSelectedPosting(null)}
        onBid={handleBid}
      />
    </div>
  );
};

export default JobPostingListPage;