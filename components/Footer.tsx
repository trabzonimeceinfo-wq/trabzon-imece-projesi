



import React from 'react';
// FIX: Use named imports for react-router-dom v6 compatibility.
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const socialLinks = [
    {
      href: '#',
      label: 'Facebook',
      icon: (
        <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
        </svg>
      ),
    },
    {
      href: '#',
      label: 'Twitter',
      icon: (
        <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
        </svg>
      ),
    },
    {
      href: '#',
      label: 'Instagram',
      icon: (
        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
        </svg>
      ),
    },
  ];
  return (
    <footer className="bg-slate-900 text-white mt-12">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              Trabzon<span className="text-secondary">İmece</span>
            </h3>
            <p className="text-slate-400 max-w-sm">Trabzon'un güvenilir ustalarını bir araya getirerek, ev ve iş yerlerinizdeki tüm tadilat, tamirat ve montaj ihtiyaçlarınız için hızlı ve kaliteli çözümler sunuyoruz.</p>
             <div className="mt-6">
                <p className="text-slate-300"><strong className="font-semibold">Adres:</strong> Ortahisar, Trabzon, Türkiye</p>
                <p className="text-slate-300"><strong className="font-semibold">E-posta:</strong> <a href="mailto:trabzonimece.info@gmail.com" className="hover:text-secondary transition-colors">trabzonimece.info@gmail.com</a></p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li><Link to="/hakkimizda" className="text-slate-400 hover:text-white transition-colors">Hakkımızda</Link></li>
              <li><Link to="/iletisim" className="text-slate-400 hover:text-white transition-colors">İletişim</Link></li>
              <li><Link to="/sss" className="text-slate-400 hover:text-white transition-colors">Sıkça Sorulan Sorular</Link></li>
              <li><Link to="/kullanim-kosullari" className="text-slate-400 hover:text-white transition-colors">Kullanım Koşulları</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Bizi Takip Edin</h3>
            <div className="flex space-x-4">
              {socialLinks.map(social => (
                <a key={social.label} href={social.href} aria-label={social.label} className="text-slate-400 hover:text-secondary transition-colors bg-slate-800 p-2 rounded-full">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Trabzonİmece. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;