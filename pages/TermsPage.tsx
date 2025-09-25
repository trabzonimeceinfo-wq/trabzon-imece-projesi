
import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-primary mb-8">Kullanım Koşulları</h1>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>
              Lütfen Trabzonİmece web sitesini ("Site") kullanmadan önce bu kullanım koşullarını ("Koşullar") dikkatlice okuyunuz. Bu Site'ye erişerek veya Site'yi kullanarak, bu Koşullar'a yasal olarak bağlı olduğunuzu kabul etmiş sayılırsınız.
            </p>

            <h2 className="text-2xl font-semibold text-secondary pt-4">1. Hizmetin Tanımı</h2>
            <p>
              Trabzonİmece, çeşitli hizmet kategorilerinde ("Hizmetler") hizmet sağlayan ustalar ("Usta") ile bu hizmetlere ihtiyaç duyan kullanıcıları ("Müşteri") bir araya getiren bir online pazar yeridir. Trabzonİmece, Ustalar tarafından sunulan hizmetlerin kalitesi, güvenliği veya yasallığı konusunda bir garanti vermez ve Usta ile Müşteri arasındaki anlaşmaların bir tarafı değildir.
            </p>

            <h2 className="text-2xl font-semibold text-secondary pt-4">2. Kullanıcı Hesapları</h2>
            <p>
              Site'nin bazı özelliklerinden faydalanabilmek için bir hesap oluşturmanız gerekebilir. Hesap bilgilerinizin (e-posta, şifre vb.) gizliliğini korumaktan ve hesabınız altında gerçekleşen tüm aktivitelerden siz sorumlusunuz. Yanlış veya eksik bilgi vererek hesap oluşturmak yasaktır.
            </p>

            <h2 className="text-2xl font-semibold text-secondary pt-4">3. Kullanıcı Yükümlülükleri</h2>
            <p>
              Kullanıcılar olarak, Site'yi kullanırken aşağıdaki kurallara uymayı kabul edersiniz:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Yasa dışı, tehditkar, taciz edici veya iftira niteliğinde içerik yayınlamamak.</li>
              <li>Diğer kullanıcıların kişisel bilgilerini izinsiz olarak toplamamak veya kullanmamak.</li>
              <li>Site'nin işleyişine müdahale edecek herhangi bir yazılım veya cihaz kullanmamak.</li>
              <li>Ustalar veya Müşteriler hakkında yanlış, yanıltıcı veya aldatıcı yorumlar yapmamak.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-secondary pt-4">4. Fikri Mülkiyet</h2>
            <p>
              Site'de yer alan tüm içerik (metinler, grafikler, logolar, görseller dahil ancak bunlarla sınırlı olmamak üzere) Trabzonİmece'ye veya lisans sağlayıcılarına aittir ve telif hakkı yasalarıyla korunmaktadır. Bu içeriği iznimiz olmadan kopyalayamaz, dağıtamaz veya türev çalışmalarını oluşturamazsınız.
            </p>

            <h2 className="text-2xl font-semibold text-secondary pt-4">5. Sorumluluğun Sınırlandırılması</h2>
            <p>
              Trabzonİmece, Usta ve Müşteri arasındaki anlaşmazlıklardan, hizmetlerin kalitesizliğinden veya hizmet sırasında meydana gelebilecek herhangi bir hasar veya kayıptan sorumlu tutulamaz. Site'nin kullanımı tamamen sizin sorumluluğunuzdadır.
            </p>
            
            <h2 className="text-2xl font-semibold text-secondary pt-4">6. Koşulların Değiştirilmesi</h2>
            <p>
              Trabzonİmece, bu Koşullar'ı herhangi bir zamanda değiştirme hakkını saklı tutar. Değişiklikler Site'de yayınlandığı anda yürürlüğe girer. Site'yi kullanmaya devam etmeniz, değiştirilmiş Koşullar'ı kabul ettiğiniz anlamına gelir.
            </p>

            <p className="pt-4">
              Bu Koşullar hakkında herhangi bir sorunuz varsa, lütfen <a href="/iletisim" className="text-secondary hover:underline">iletişim sayfamız</a> üzerinden bizimle iletişime geçin.
            </p>
             <p className="text-sm text-gray-500">Son Güncelleme: {new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
