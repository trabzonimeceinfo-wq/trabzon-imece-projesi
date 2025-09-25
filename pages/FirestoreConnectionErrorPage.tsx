

import React from 'react';
import { Link } from 'react-router-dom';

const FirestoreConnectionErrorPage: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-primary mb-4">Firestore Bağlantı Hataları ve Çözüm Yolları</h1>
          <p className="text-center text-gray-600 mb-8">"[code=unavailable]" ve tekrarlayan bağlantı hataları için sorun giderme rehberi.</p>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">

            <blockquote className="border-l-4 border-primary-light bg-slate-50 p-4 rounded-r-lg">
                <h2 className="text-xl font-semibold text-secondary mt-0">Hatanın Anlamı Nedir?</h2>
                <p className="mt-2">
                    Bu hata, uygulamanızın (tarayıcınızın) Google Cloud Firestore veritabanı sunucularıyla iletişim kurmaya çalıştığı ancak bir yanıt alamadığı anlamına gelir. Firestore SDK'sı bu durumu genellikle cihazınızdaki bir internet bağlantısı sorununa bağlar.
                </p>
            </blockquote>

            <h2 className="text-2xl font-semibold text-secondary pt-4">Adım Adım Sorun Giderme Kontrol Listesi</h2>
            
            <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Kategori 1: Sizin Tarafınızdaki Sorunlar (En Yüksek İhtimal)</h3>
                <ol className="list-decimal pl-6 mt-4 space-y-2">
                    <li><strong>İnternet Bağlantınız:</strong> İnternet bağlantınızın stabil olduğundan emin olun. Başka bir web sitesine girmeyi veya farklı bir ağa (örn: mobil internet) bağlanmayı deneyin.</li>
                    <li><strong>Güvenlik Duvarı (Firewall) veya Antivirüs:</strong> Güvenlik yazılımları, özellikle şirket ağlarında, Google sunucularına giden bağlantıları engelleyebilir. Bu yazılımları geçici olarak devre dışı bırakıp tekrar deneyin.</li>
                    <li><strong>VPN veya Proxy Ayarları:</strong> Eğer bir VPN veya Proxy kullanıyorsanız, bu servisler bağlantıyı engelleyebilir. Kapatıp doğrudan internet bağlantınızla deneyin.</li>
                    <li><strong>Tarayıcı Eklentileri (Ad-Blocker vb.):</strong> Reklam engelleyiciler veya gizlilik eklentileri, Firebase bağlantılarını yanlışlıkla engelleyebilir. Tarayıcınızı "Gizli Sekme"de açarak test edin.</li>
                    <li><strong>DNS Problemleri:</strong> Nadiren de olsa, DNS sunucunuz Google sunucularını doğru çözümleyemiyor olabilir. Google'ın DNS'ini (8.8.8.8) kullanmayı deneyebilirsiniz.</li>
                    <li><strong>Bilgisayarınızın Tarih ve Saati:</strong> Bilgisayarınızın tarih ve saatinin yanlış olması, güvenli bağlantı (SSL/TLS) kurmada sorunlara yol açabilir. Ayarlarınızın doğru olduğunu kontrol edin.</li>
                </ol>
            </div>

            <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Kategori 2: Firebase Proje Yapılandırma Sorunları</h3>
                <ol className="list-decimal pl-6 mt-4 space-y-2">
                    <li><strong>Firestore Güvenlik Kuralları:</strong> Hatalı yazılmış kurallar zaman aşımına neden olabilir. Test etmek için kurallarınızı geçici olarak herkese açık hale getirebilirsiniz. <strong>Not: Bu sadece test amaçlıdır ve production'da asla kullanılmamalıdır.</strong>
                        <pre className="bg-slate-800 text-white p-3 rounded-md text-sm my-2"><code>{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}</code></pre>
                        Eğer bu kuralla çalışıyorsa, sorun orijinal kurallarınızdadır.
                    </li>
                    <li><strong>Firestore Veritabanı Durumu:</strong> Firebase konsolunda, projeniz için Firestore veritabanını oluşturduğunuzdan ve doğru konumda olduğundan emin olun.</li>
                    <li><strong>API Anahtarı Kısıtlamaları:</strong> Google Cloud Console'da API anahtarınıza getirdiğiniz kısıtlamaların (örn: sadece belirli web sitelerinden gelen isteklere izin verme) doğru yapılandırıldığını kontrol edin.</li>
                </ol>
            </div>

             <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Kategori 3: Google Tarafındaki Sorunlar (En Düşük İhtimal)</h3>
                <p className="mt-4">
                    Çok nadir de olsa, Google'ın kendi servislerinde bölgesel bir sorun yaşanıyor olabilir. Bunu kontrol etmek için <a href="https://status.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-semibold">Google Cloud Durum Sayfası</a>'nı ziyaret edebilirsiniz.
                </p>
            </div>

             <blockquote className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r-lg mt-12">
                <h2 className="text-xl font-semibold text-yellow-800 mt-0">Sürekli Tekrarlayan Uyarılar Ne Anlama Geliyor?</h2>
                <p className="mt-2">
                    "RPC 'Dinleme' akışı ... aktarımında hata oluştu" gibi sürekli tekrarlayan uyarılar görüyorsanız, bu yeni bir hata değildir. Bu, ilk bağlantı hatasının devam eden bir sonucudur. Firestore SDK'sı, bağlantı kuramadığında pes etmez ve belirli aralıklarla ("exponential backoff" tekniğiyle) sunucuya tekrar ulaşmayı dener. Gördüğünüz her bir uyarı, bu başarısız yeniden bağlanma denemelerinden birini temsil eder.
                </p>
            </blockquote>

            <h2 className="text-2xl font-semibold text-secondary pt-4">Hızlı Teşhis İçin Öncelikli Eylem Planı</h2>
            <p>
              Eğer sorun devam ediyorsa, kaynağını en hızlı şekilde bulmak için aşağıdaki 3 adımı deneyin:
            </p>

            <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Adım 1: Gizli Sekme Testi (En Önemli Test)</h3>
                <p className="mt-2">Uygulamanızı tarayıcınızda <strong>Gizli Sekme (Incognito Window)</strong> ile açın.</p>
                <p className="mt-2"><strong>Sonuç:</strong> Eğer gizli sekmede çalışıyorsa, sorun %100 tarayıcı eklentilerinizden (özellikle Ad-Blocker) veya tarayıcı önbelleğinden (cache) kaynaklanıyordur. Eklentilerinizi tek tek devre dışı bırakarak sorunlu olanı bulun.</p>
            </div>

            <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Adım 2: Ağ Değiştirme Testi</h3>
                <p className="mt-2">Mümkünse, bilgisayarınızı tamamen farklı bir ağa bağlayın. Örneğin, evdeki Wi-Fi yerine <strong>telefonunuzun mobil internetini (hotspot)</strong> kullanarak bağlanmayı deneyin.</p>
                <p className="mt-2"><strong>Sonuç:</strong> Eğer mobil internet ile çalışıyorsa, sorun %100 mevcut internet bağlantınızdadır (Modem, Servis Sağlayıcı, Güvenlik Duvarı ayarları vb.).</p>
            </div>

            <div className="p-6 border rounded-lg shadow-sm bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Adım 3: Güvenlik Yazılımlarını Kontrol Etme</h3>
                <p className="mt-2">Eğer ilk iki adım sorunu çözmediyse, bilgisayarınızdaki <strong>Antivirüs ve Güvenlik Duvarı (Firewall)</strong> yazılımlarını geçici olarak tamamen devre dışı bırakıp tekrar deneyin. Bu, özellikle şirket veya okul gibi kısıtlı ağlarda yaygın bir sebeptir.</p>
            </div>

             <div className="text-center mt-10">
                <Link to="/" className="bg-primary text-white font-bold px-8 py-3 rounded-lg hover:bg-blue-800 transition-all duration-300">
                    Ana Sayfaya Dön
                </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirestoreConnectionErrorPage;