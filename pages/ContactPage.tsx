import React, { useState, useRef } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        general: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Refs for focus management on validation error
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const subjectRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear specific and general errors when user starts typing
        if (errors[name as keyof typeof errors] || errors.general) {
            setErrors(prev => ({...prev, [name]: '', general: ''}));
        }
    };
    
    const validate = () => {
        const newErrors = { name: '', email: '', subject: '', message: '', general: '' };
        let isValid = true;
        let firstErrorField: 'name' | 'email' | 'subject' | 'message' | null = null;

        if (formData.name.trim().length < 2) {
            newErrors.name = 'Adınız Soyadınız en az 2 karakter olmalıdır.';
            isValid = false;
            if (!firstErrorField) firstErrorField = 'name';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'E-posta Adresiniz zorunludur.';
            isValid = false;
            if (!firstErrorField) firstErrorField = 'email';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
            isValid = false;
             if (!firstErrorField) firstErrorField = 'email';
        }

        if (formData.subject.trim().length < 5) {
            newErrors.subject = 'Konu alanı en az 5 karakter olmalıdır.';
            isValid = false;
            if (!firstErrorField) firstErrorField = 'subject';
        }

        if (formData.message.trim().length < 10) {
            newErrors.message = 'Mesajınız en az 10 karakter olmalıdır.';
            isValid = false;
            if (!firstErrorField) firstErrorField = 'message';
        }

        setErrors(newErrors);
        
        // Focus the first field with an error for better UX
        if (firstErrorField === 'name') nameRef.current?.focus();
        else if (firstErrorField === 'email') emailRef.current?.focus();
        else if (firstErrorField === 'subject') subjectRef.current?.focus();
        else if (firstErrorField === 'message') messageRef.current?.focus();

        return isValid;
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        
        setIsLoading(true);
        setErrors(prev => ({ ...prev, general: '' }));

        try {
            // --- Backend Integration Simulation ---
            // In a real-world application, this is where you would send the form data
            // to a backend service.
            
            // For this demonstration, we simulate a network request with a 1.5-second delay.
            await new Promise(resolve => setTimeout(resolve, 1500));

            // To test the error handling, you can uncomment the line below:
            // throw new Error("Simulated server error.");
            
            // The destination email is now the one provided by the user in the form.
            console.log(`Form submission successful (simulated). A copy of the data would be sent to ${formData.email}:`, formData);
            setSubmitted(true);

        } catch (error) {
            console.error("Simulated form submission error:", error);
            setErrors(prev => ({ ...prev, general: 'Mesaj gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' }));
        } finally {
            setIsLoading(false);
        }
    };
    
    const inputClass = (field: keyof typeof errors) => `mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 ${errors[field] ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-primary'}`;


    return (
        <div className="py-12 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-primary">İletişim</h1>
                    <p className="text-gray-600 mt-2">Soru, öneri veya geri bildirimleriniz için bize ulaşın.</p>
                </div>

                <div className="mt-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
                    {/* Contact Form */}
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Mesaj Gönderin</h2>
                        {submitted ? (
                             <div className="text-center py-8 px-4 bg-green-50 rounded-lg">
                                <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="text-xl font-bold mt-4 text-green-700">Teşekkürler!</h3>
                                {/* Success message now reflects that the email is sent to the user's address. */}
                                <p className="text-gray-600 mt-2">Mesajınız başarıyla alınmıştır. Bir kopyası <span className="font-semibold">{formData.email}</span> adresine gönderilecektir.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Adınız Soyadınız</label>
                                    <input type="text" id="name" name="name" ref={nameRef} value={formData.name} onChange={handleChange} required className={inputClass('name')} />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-posta Adresiniz</label>
                                    <input type="email" id="email" name="email" ref={emailRef} value={formData.email} onChange={handleChange} required className={inputClass('email')} />
                                     {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Konu</label>
                                    <input type="text" id="subject" name="subject" ref={subjectRef} value={formData.subject} onChange={handleChange} required className={inputClass('subject')} />
                                    {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mesajınız</label>
                                    <textarea id="message" name="message" rows={4} ref={messageRef} value={formData.message} onChange={handleChange} required className={inputClass('message')}></textarea>
                                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                                </div>
                                 {errors.general && <p className="text-red-500 text-sm mt-1 p-3 bg-red-50 rounded-md text-center">{errors.general}</p>}
                                <div>
                                    <button type="submit" disabled={isLoading} className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-slate-400 disabled:cursor-not-allowed">
                                        {isLoading ? 'Gönderiliyor...' : 'Gönder'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                         <h2 className="text-2xl font-semibold text-gray-800 mb-6">İletişim Bilgilerimiz</h2>
                         <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="bg-primary text-white p-3 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Adres</h3>
                                <p className="text-gray-600">Trabzon Teknoloji Geliştirme Bölgesi, Ortahisar, Trabzon, Türkiye</p>
                            </div>
                         </div>
                         <div className="flex items-start space-x-4">
                             <div className="flex-shrink-0">
                                <div className="bg-primary text-white p-3 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">E-posta</h3>
                                <p className="text-gray-600"><a href="mailto:trabzonimece.info@gmail.com" className="text-secondary hover:underline">trabzonimece.info@gmail.com</a></p>
                            </div>
                         </div>
                         <div className="flex items-start space-x-4">
                             <div className="flex-shrink-0">
                                <div className="bg-primary text-white p-3 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Telefon</h3>
                                <p className="text-gray-600">+90 (555) 123 45 67 (Sadece WhatsApp)</p>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;