import React from 'react';

export const TRABZON_DISTRICTS = [
  "Akçaabat", "Araklı", "Arsin", "Beşikdüzü", "Çarşıbaşı", "Çaykara", 
  "Dernekpazarı", "Düzköy", "Hayrat", "Köprübaşı", "Maçka", "Of", 
  "Ortahisar", "Sürmene", "Şalpazarı", "Tonya", "Vakfıkebir", "Yomra"
];

// SVG Icons as React Components
export const PlumbingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M12.5 8.35C12.5 7.55 11.85 7 11 7H8.5c-.55 0-1-.45-1-1s.45-1 1-1h6c.55 0 1-.45 1-1s-.45-1-1-1h-6C7.34 3 6.5 4.34 6.5 6v2.5H4c-.55 0-1 .45-1 1s.45 1 1 1h2.5V18c0 .55.45 1 1 1s1-.45 1-1v-2.5h1.5c.8 0 1.5-.65 1.5-1.5v-2.3c0-.8-.65-1.5-1.5-1.5H8.5V8.5h2.5c.28 0 .5-.22.5-.5Z"/>
    <path d="M15.5 5c-2.29 0-3 2.1-3 3.5v.85c1.19.41 2 1.51 2 2.85v1.6c0 1.34-.81 2.44-2 2.85v.85c0 1.4 1 3.5 3 3.5h3c.55 0 1 .45 1 1s-.45 1-1 1h-3c-2.42 0-4.5-2.02-4.5-4.5v-1.05c-1.21-.41-2-1.5-2-2.75v-2.4c0-1.25.79-2.34 2-2.75V8.5C11 6.02 13.08 4 15.5 4h3c.55 0 1 .45 1 1s-.45 1-1 1h-3Z"/>
  </svg>
);

export const ElectricianIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M13.25 14.41 11 17.5v2.75c0 .41.34.75.75.75s.75-.34.75-.75V17.5l2.13-3.56c.2-.33.04-.78-.29-1-.18-.12-.4-.14-.6-.05Z"/>
    <path d="M14.25 2.09c-.48-.25-1.09-.07-1.29.45l-4.89 8.16c-.2.52-.01 1.12.47 1.26.16.08.34.12.52.12.35 0 .69-.2.85-.53l4.89-8.16c.2-.52.01-1.12-.47-1.26Z"/>
  </svg>
);

export const PaintIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M18 10H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1Z"/>
    <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm-1 14H4V7h16v11Z M17 14h-2v2c0 .55-.45 1-1 1s-1-.45-1-1v-2h-2c-.55 0-1-.45-1-1s.45-1 1-1h2v-2c0-.55.45-1 1-1s1 .45 1 1v2h2c.55 0 1 .45 1 1s-.45 1-1 1Z"/>
  </svg>
);

export const FurnitureIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M21 9h-2v4c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V9H3c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1h1v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h10v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h1c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1Z"/>
    <path d="M19 3H5c-1.1 0-2 .9-2 2v8h18V5c0-1.1-.9-2-2-2Z"/>
  </svg>
);

export const TilingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M14 10v4h-4v-4h4Zm-6 6v4H4v-4h4Zm12 0v4h-4v-4h4ZM8 4v4H4V4h4Zm12 0v4h-4V4h4Z"/>
    <path d="M21 21h-6v-6h6v6ZM9 21H3v-6h6v6Zm12-12h-6V3h6v6ZM9 9H3V3h6v6Z"/>
  </svg>
);

export const BoilerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M17 12c0-1.1-.9-2-2-2h-6c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2v-2Z"/>
    <path d="M18 2H6c-1.66 0-3 1.34-3 3v14c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3Zm-1 16H7c-.55 0-1-.45-1-1s.45-1 1-1h10c.55 0 1 .45 1 1s-.45 1-1 1Zm-7-8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2Zm4 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2Z"/>
  </svg>
);

export const FlooringIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M16 3H3v6h13V3Zm5 8h-9v6h9v-6Z"/>
    <path d="M21 3h-3v6h3V3ZM9 11H3v6h6v-6Zm12 0h-3v6h3v-6ZM9 3H3v6h6V3Zm12 8h-9v6h9v-6ZM9 11H3v6h6v-6Z M21 19h-3v-6h3v6Zm-6-8h-3v6h3v-6Z"/>
  </svg>
);

export const AcIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3Z"/>
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm-8 11c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5Z"/>
  </svg>
);

export const RoofingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M13 18v-4h3v-2h-3v-2h3V8h-3V6h3V4h-3c-1.66 0-3 1.34-3 3v13h5v-2h-2Z"/>
    <path d="M19.79 8.21C19.4 7.82 18.91 7.6 18.4 7.6H2c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h16.4c.51 0 1-.22 1.39-.61l2-2c.39-.39.39-1.02 0-1.41l-2-2Z"/>
  </svg>
);

export const DrywallIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M5 21h14c1.1 0 2-.9 2-2v-6H3v6c0 1.1.9 2 2 2Z"/>
    <path d="M17 2H7C5.9 2 5 2.9 5 4v9h14V4c0-1.1-.9-2-2-2Z"/>
  </svg>
);

export const WeldingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8Z"/>
    <path d="M13 8.05v-2.07c0-.52-.61-.83-.99-.54l-5.45 4.09c-.33.25-.33.73 0 .98l5.45 4.09c.38.28.99-.03.99-.54V12h3c.55 0 1-.45 1-1s-.45-1-1-1h-3v-.95Z"/>
  </svg>
);

export const GlassIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2Zm-8 18H4v-8h8v8Zm0-10H4V4h8v8Zm8 10h-8V4h8v16Z"/>
    <path d="M11 20H4c-1.1 0-2-.9-2-2v-7h9v9Zm0-11H2V4c0-1.1.9-2 2-2h7v9Zm1-9h7c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2h-7V2Z"/>
  </svg>
);

export const DemolitionIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M15 13.5c0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5Z"/>
    <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Zm-10 5c4.14 0 7.5-3.36 7.5-7.5S16.14 2 12 2 4.5 5.36 4.5 9.5 8.86 17 12 17Z"/>
  </svg>
);

export const ApplianceRepairIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M19 8H5c-1.66 0-3 1.34-3 3v6c0 1.66 1.34 3 3 3h14c1.66 0 3-1.34 3-3v-6c0-1.66-1.34-3-3-3Zm-7 8c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5Z"/>
    <path d="M12 7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6Zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4Z"/>
  </svg>
);

export const LandscapingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path opacity="0.4" d="M17 14v-2c0-1.65-1.35-3-3-3s-3 1.35-3 3v2h6Z"/>
    <path d="M21.58 15.61c-.5-.27-1.07-.44-1.68-.53V10c0-2.76-2.24-5-5-5s-5 2.24-5 5v5.08c-.61.09-1.18.26-1.68.53-.73.39-1.02 1.25-.63 1.98.39.73 1.25 1.02 1.98.63.14-.07.26-.16.38-.26.69.83 1.62 1.43 2.68 1.7V21c0 .55.45 1 1 1s1-.45 1-1v-1.28c1.06-.27 1.99-.86 2.68-1.7.12.1.24.19.38.26.73.39 1.59.1 1.98-.63.39-.73.1-1.59-.63-1.98Z"/>
  </svg>
);

export const CATEGORIES = [
  { name: 'Sıhhi Tesisat', icon: PlumbingIcon, slug: 'sihhi-tesisat' },
  { name: 'Elektrik', icon: ElectricianIcon, slug: 'elektrik' },
  { name: 'Boya-Badana', icon: PaintIcon, slug: 'boya-badana' },
  { name: 'Mobilya Montajı', icon: FurnitureIcon, slug: 'mobilya-montaj' },
  { name: 'Fayans & Seramik', icon: TilingIcon, slug: 'fayans-seramik' },
  { name: 'Kombi Servisi', icon: BoilerIcon, slug: 'kombi-servisi' },
  { name: 'Parke & Zemin', icon: FlooringIcon, slug: 'parke-zemin' },
  { name: 'Klima Servisi', icon: AcIcon, slug: 'klima-servisi' },
  { name: 'Çatı & İzolasyon', icon: RoofingIcon, slug: 'cati-izolasyon' },
  { name: 'Alçıpan', icon: DrywallIcon, slug: 'alcipan' },
  { name: 'Demir Doğrama', icon: WeldingIcon, slug: 'demir-dograma' },
  { name: 'Cam & Ayna', icon: GlassIcon, slug: 'cam-ayna' },
  { name: 'Yıkım & Moloz', icon: DemolitionIcon, slug: 'yikim-moloz' },
  { name: 'Beyaz Eşya Tamiri', icon: ApplianceRepairIcon, slug: 'beyaz-esya-tamiri' },
  { name: 'Peyzaj & Bahçe', icon: LandscapingIcon, slug: 'peyzaj-bahce' },
];

export const SUB_SPECIALTIES: Record<string, string[]> = {
  'Sıhhi Tesisat': ['Musluk Tamiri', 'Klozet Tamiri & Montajı', 'Su Kaçağı Tespiti', 'Gider Açma', 'Kalorifer & Petek Temizliği', 'Tesisat Döşeme'],
  'Elektrik': ['Sigorta & Pano Arızası', 'Avize & Lamba Montajı', 'Priz & Anahtar Montajı', 'İnternet & Telefon Hattı', 'Komple Tesisat Yenileme', 'Güvenlik Kamerası Kurulumu'],
  'Boya-Badana': ['İç Cephe Boya', 'Dış Cephe Boya', 'Saten Alçı', 'Kartonpiyer & Stropiyer', 'Duvar Kağıdı Uygulama', 'Dekoratif Boya'],
  'Mobilya Montajı': ['Dolap Kurulumu', 'Yatak Odası Montajı', 'Mutfak Dolabı Montajı/Tamiri', 'TV Ünitesi Kurulumu', 'Kapı & Menteşe Tamiri', 'Ofis Mobilyası Kurulumu'],
  'Fayans & Seramik': ['Banyo Fayans Döşeme', 'Mutfak Fayans Döşeme', 'Zemin Seramik Döşeme', 'Balkon & Teras Seramik', 'Derz Dolgu Yenileme'],
  'Kombi Servisi': ['Yıllık Bakım', 'Arıza Tespiti & Onarımı', 'Petek Temizliği', 'Kombi Montajı & Değişimi', 'Yoğuşmalı Kombi Servisi'],
  'Parke & Zemin': ['Laminat Parke Döşeme', 'Süpürgelik Montajı', 'Parke Tamiri & Sistre Cila', 'PVC Zemin Kaplama'],
  'Klima Servisi': ['Klima Montajı & Sökümü', 'Yıllık Bakım & Gaz Dolumu', 'Arıza Tespiti & Onarımı', 'Klima Temizliği'],
  'Çatı & İzolasyon': ['Çatı Aktarma & Onarımı', 'Su Yalıtımı (İzolasyon)', 'Çatı Oluk Temizliği & Tamiri', 'Kiremit Çatı Yapımı'],
  'Alçıpan': ['Asma Tavan', 'Bölme Duvar', 'TV Ünitesi', 'Gizli Işık Bandı', 'Alçı Sıva'],
  'Demir Doğrama': ['Ferforje Kapı & Korkuluk', 'Pencere Demiri', 'Demir Kapı Tamiri', 'Kaynak İşleri', 'Çelik Konstrüksiyon'],
  'Cam & Ayna': ['Pencere Camı Değişimi', 'Cam Balkon Montajı & Tamiri', 'Duşakabin Montajı & Tamiri', 'Ayna Montajı'],
  'Yıkım & Moloz': ['Duvar Yıkımı', 'Şap & Beton Kırma', 'Fayans Kırma', 'Moloz Atımı'],
  'Beyaz Eşya Tamiri': ['Çamaşır Makinesi Tamiri', 'Bulaşık Makinesi Tamiri', 'Buzdolabı Tamiri', 'Fırın & Ocak Tamiri'],
  'Peyzaj & Bahçe': ['Çim Biçme & Bakımı', 'Ağaç Budama', 'Bahçe Düzenlemesi', 'Otomatik Sulama Sistemi Kurulumu'],
};

export const ShieldCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const ShieldAlertIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M12 8v4"></path>
    <path d="M12 16h.01"></path>
  </svg>
);

export const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const BuildingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </svg>
);

export const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

export const HandshakeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 16.5 12 14l-2.5 2.5"/><path d="m14.5 16.5 5-5L12 4l-7.5 7.5 5 5"/>
        <path d="M4 19.5V15l7.5-7.5L12 8l-5 5-2.5-2.5"/><path d="M19.5 5 18 6.5"/><path d="m5 18 1.5-1.5"/>
    </svg>
);

export const StarReviewIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);