

import React from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link } from 'react-router-dom';

interface EmailTemplatePreviewProps {
  title: string;
  subject: string;
  children: React.ReactNode;
}

const EmailTemplatePreview: React.FC<EmailTemplatePreviewProps> = ({ title, subject, children }) => {
  return (
    <div className="bg-white rounded-lg shadow-md mb-12">
      <h2 className="text-xl font-bold text-gray-800 p-4 border-b bg-gray-50 rounded-t-lg">{title}</h2>
      <div className="p-6">
        <div className="bg-gray-100 p-3 rounded-md text-sm mb-6">
          <p><span className="font-semibold text-gray-600">Konu:</span> {subject}</p>
          <p><span className="font-semibold text-gray-600">Kime:</span> [usta.email@ornek.com]</p>
          <p><span className="font-semibold text-gray-600">Kimden:</span> Trabzonİmece &lt;info@trabzonimece.com&gt;</p>
        </div>
        <div className="prose prose-sm max-w-none border-t pt-6">
          {children}
        </div>
      </div>
    </div>
  );
};


const EmailTemplatesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">E-posta Şablonları</h1>
        <Link to="/admin" className="text-sm font-semibold text-primary hover:underline">
          &larr; Admin Paneline Dön
        </Link>
      </div>
      <p className="text-gray-600 mb-8">Usta başvuru durumlarına göre gönderilecek e-posta şablonlarının önizlemesi.</p>

      {/* Onay E-postası */}
      <EmailTemplatePreview
        title="Onay E-postası Şablonu"
        subject="Trabzonİmece Usta Başvurunuz Onaylandı!"
      >
        <h4>Merhaba [Usta Adı Soyadı],</h4>
        <p>Harika haber! Trabzonİmece platformuna yaptığınız usta başvurunuz incelenmiş ve onaylanmıştır. Aramıza hoş geldiniz!</p>
        <p>Profiliniz artık sitemizde aktif durumdadır ve Trabzon'daki potansiyel müşteriler tarafından görüntülenebilir. Müşterilerden mesajlar ve iş teklifleri almaya başlayabilirsiniz.</p>
        <p>Profilinizin güncel ve eksiksiz olduğundan emin olmak için panelinize göz atmanızı öneririz.</p>
        <p style={{ textAlign: 'center', margin: '2rem 0' }}>
            <Link to="/panel" style={{
                backgroundColor: '#004A7F',
                color: 'white',
                padding: '12px 24px',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 'bold'
            }}>
                Panelinize Gidin
            </Link>
        </p>
        <p>Başarılar dileriz!</p>
        <p>
          Saygılarımızla,<br />
          Trabzonİmece Ekibi
        </p>
      </EmailTemplatePreview>

      {/* Red E-postası */}
      <EmailTemplatePreview
        title="Red E-postası Şablonu"
        subject="Trabzonİmece Usta Başvurunuz Hakkında"
      >
        <h4>Merhaba [Usta Adı Soyadı],</h4>
        <p>Trabzonİmece platformuna usta olarak katılmak üzere gösterdiğiniz ilgi için teşekkür ederiz.</p>
        <p>Başvurunuzu dikkatle inceledik. Maalesef bu aşamada, başvurunuzun platformumuzun mevcut kriterlerini karşılamadığını bildirmek durumundayız.</p>
        <p>Bu kararımızın, mesleki becerilerinize yönelik bir değerlendirme olmadığını belirtmek isteriz. Platformumuzda yüksek bir hizmet standardı ve güven ortamı sağlamak adına belirlediğimiz bazı ön koşullar bulunmaktadır.</p>
        <p>Gelecekte kriterlerimizi karşıladığınızı düşündüğünüzde tekrar başvuruda bulunmaktan çekinmeyin. Meslek hayatınızda başarılar dileriz.</p>
        <p>
          Saygılarımızla,<br />
          Trabzonİmece Ekibi
        </p>
      </EmailTemplatePreview>

      {/* Beklemede E-postası */}
      <EmailTemplatePreview
        title="Beklemede E-postası Şablonu"
        subject="Trabzonİmece Usta Başvurunuz Alındı"
      >
        <h4>Merhaba [Usta Adı Soyadı],</h4>
        <p>Trabzonİmece usta ailesine katılmak için yaptığınız başvuru tarafımıza ulaşmıştır. Platformumuza gösterdiğiniz ilgi için teşekkür ederiz!</p>
        <p>Başvurunuz şu anda ekibimiz tarafından incelenmektedir. Bu süreç genellikle birkaç iş günü sürmektedir. Başvurunuzun durumuyla ilgili en kısa sürede sizi bilgilendireceğiz.</p>
        <p>Sabrınız için teşekkür ederiz.</p>
        <p>
          Saygılarımızla,<br />
          Trabzonİmece Ekibi
        </p>
      </EmailTemplatePreview>
    </div>
  );
};

export default EmailTemplatesPage;