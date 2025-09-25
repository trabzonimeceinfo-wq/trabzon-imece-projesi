
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-primary mb-8">Hakkımızda</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p>
              <strong>Trabzonİmece</strong>, Trabzon şehrinin zengin zanaatkar kültürünü dijital dünyaya taşıyan, yerel usta ve zanaatkarlarla hizmet arayanları buluşturan modern bir platformdur. Amacımız, Trabzon ve çevresinde yaşayanların, ihtiyaç duydukları her türlü tamirat, tadilat, montaj ve bakım hizmeti için güvenilir, işinin ehli ve doğrulanmış ustalara kolayca ulaşmasını sağlamaktır.
            </p>
            
            <h2 className="text-2xl font-semibold text-secondary mt-8">Misyonumuz</h2>
            <p>
              Misyonumuz, teknolojinin gücünü kullanarak yerel ekonomiyi desteklemek ve hizmet arayanlar için güvenilir bir köprü oluşturmaktır. "İmece" kültüründen aldığımız ilhamla, komşuluk ve dayanışma ruhunu dijitalde yaşatarak, insanların evleri ve iş yerleri için en doğru ustayı bulma sürecini stresli bir arayıştan keyifli bir deneyime dönüştürmeyi hedefliyoruz.
            </p>

            <h2 className="text-2xl font-semibold text-secondary mt-8">Vizyonumuz</h2>
            <p>
              Vizyonumuz, Trabzon'da usta arayışında akla gelen ilk ve en güvenilir platform olmaktır. Usta profillerindeki şeffaflık, müşteri yorumları ve puanlama sistemi ile hizmet kalitesini sürekli en üst seviyede tutarak, hem müşteriler hem de ustalar için adil ve verimli bir pazar yeri oluşturmayı amaçlıyoruz.
            </p>

            <h2 className="text-2xl font-semibold text-secondary mt-8">Neden Trabzonİmece?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Güvenilirlik:</strong> Platformumuzdaki tüm ustalar, belirli doğrulama süreçlerinden geçerek profillerini oluşturur.</li>
              <li><strong>Şeffaflık:</strong> Usta profillerindeki gerçek müşteri yorumları ve puanları sayesinde karar vermeniz kolaylaşır.</li>
              <li><strong>Kolaylık:</strong> Birkaç tıkla ihtiyacınız olan kategorideki ustalara ulaşabilir, profillerini inceleyebilir ve onlarla doğrudan iletişime geçebilirsiniz.</li>
              <li><strong>Yerel Destek:</strong> Trabzonİmece'yi kullanarak, şehrinizdeki yerel esnafı ve zanaatkarları desteklemiş olursunuz.</li>
            </ul>
            
            <p className="mt-8">
              İster acil bir su tesisatçısına, ister evinizi boyayacak bir ustaya, ister mobilyalarınızı monte edecek bir marangoza ihtiyacınız olsun, Trabzonİmece yanınızda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
