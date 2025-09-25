

import React from 'react';
import { Link } from 'react-router-dom';

const FirestoreRecurringErrorPage: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-primary mb-4">Israrcı Firestore Bağlantı Uyarısı ve Anlamı</h1>
          <p className="text-center text-gray-600 mb-8">"RPC 'Dinleme' akışı ... aktarımında hata oluştu" uyarısının ne anlama geldiği ve çözümü.</p>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">

            <blockquote className="border-l-4 border-primary-light bg-slate-50 p-4 rounded-r-lg">
                <h2 className="text-xl font-semibold text-secondary mt-0">Bu Sürekli Tekrarlayan Uyarılar Ne Anlama Geliyor?</h2>
                <p className="mt-2">
                    Bu durum, yeni bir hata değil, aynı <strong>`[code=unavailable]`</strong> (bağlantı yok) hatasının devam eden bir sonucudur. Firestore SDK'sı (yazılım kütüphanesi) pes etmez ve belirli aralıklarla sunucuya tekrar ulaşmayı dener. Gördüğünüz her bir uyarı, bu başarısız yeniden bağlanma denemelerinden birini temsil eder.
                </p>
                <p className="mt-2">
                    Bu yeniden deneme mekanizmasına "exponential backoff" (üssel geri çekilme) denir ve sunucuyu yormamak için yapılan standart bir davranıştır.
                </p>
            </blockquote>

            <h2 className="text-2xl font-semibold text-secondary pt-4">Sonuç ve Öncelikli Eylem Planı</h2>
            <p>
              Bu durum, hatanın kodunuzda olmadığını neredeyse kesinleştiriyor. Sorun, uygulamanızın çalıştığı ortam (tarayıcınız, ağınız) ile Google sunucuları arasındaki fiziksel veya sanal bir engelden kaynaklanıyor. Sorunu en hızlı şekilde teşhis etmek için öncelikli olarak aşağıdaki adımları deneyin:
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

export default FirestoreRecurringErrorPage;