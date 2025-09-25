
import React, { useState } from 'react';

const faqData = [
    {
        question: 'Trabzonİmece platformunu kullanmak ücretli mi?',
        answer: 'Müşteriler için platformumuzu kullanmak tamamen ücretsizdir. Üye olabilir, usta arayabilir, iş ilanı verebilir ve ustalara mesaj gönderebilirsiniz. Ustalar için ise platforma kayıt ve profil listeleme belirli koşullar altında ücretli veya ücretsiz olabilir. Detaylar için "Usta Olarak Başvur" sayfasını ziyaret edebilirsiniz.'
    },
    {
        question: 'Aradığım usta için nasıl arama yapabilirim?',
        answer: 'Ana sayfadaki arama çubuğuna ihtiyacınız olan hizmeti (örn: "musluk tamiri") veya usta kategorisini ("sıhhi tesisat") yazarak arama yapabilirsiniz. Ayrıca ilçe seçerek aramanızı daraltabilirsiniz. "Ustaları Keşfet" sayfasındaki filtreleme seçeneklerini kullanarak da detaylı arama yapabilirsiniz.'
    },
    {
        question: 'Bir ustayla nasıl iletişime geçebilirim?',
        answer: 'İlgilendiğiniz ustanın profil sayfasına giderek "İletişime Geç" butonuna tıklayabilirsiniz. Bu buton, ustaya doğrudan mesaj göndermenizi sağlayan bir pencere açacaktır. Mesaj gönderebilmek için siteye üye olup giriş yapmanız gerekmektedir.'
    },
    {
        question: 'Usta olarak platforma nasıl kayıt olabilirim?',
        answer: 'Ana menüde bulunan "Usta Olarak Başvur" linkine tıklayarak başvuru formuna ulaşabilirsiniz. Formu eksiksiz doldurup gerekli belgeleri yükledikten sonra başvurunuzu gönderebilirsiniz. Başvurunuz ekibimiz tarafından incelendikten sonra onay sürecine alınacaktır.'
    },
    {
        question: 'Usta profillerinin güvenilir olduğunu nasıl anlarım?',
        answer: 'Platformumuzdaki ustaların profillerini onaylamadan önce belirli doğrulama adımları uygularız. Ayrıca, bir usta hakkında en iyi bilgiyi, daha önce hizmet almış müşterilerin yaptığı yorumlar ve verdiği puanlar sağlar. Karar vermeden önce usta profilindeki yorumları okumanızı tavsiye ederiz.'
    },
    {
        question: 'Hizmet aldıktan sonra ustayı nasıl değerlendirebilirim?',
        answer: 'Hizmet aldığınız ustanın profil sayfasına giderek "Yorum Yap ve Puanla" butonunu kullanabilirsiniz. Değerlendirme yapabilmek için siteye giriş yapmış olmanız gerekmektedir. Yorumlarınız ve puanlarınız, hem ustanın profilinde görünür olur hem de diğer kullanıcılara yardımcı olur.'
    }
];

const FaqItem: React.FC<{ faq: typeof faqData[0], isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200 py-4">
            <button onClick={onClick} className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800 focus:outline-none">
                <span>{faq.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                </p>
            </div>
        </div>
    )
};

const FaqPage: React.FC = () => {
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const handleToggleFaq = (index: number) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    return (
        <div className="bg-white py-12">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold text-center text-primary mb-8">Sıkça Sorulan Sorular (SSS)</h1>
                    <div className="mt-8">
                        {faqData.map((faq, index) => (
                            <FaqItem 
                                key={index} 
                                faq={faq}
                                isOpen={openFaqIndex === index}
                                onClick={() => handleToggleFaq(index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FaqPage;
