import React from 'react';

const FirebaseConfigErrorPage: React.FC = () => {
  const codeSnippet = `
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQmm2cSqEXxfTfwbTjjtCiRWHzdk1-vzY",
  authDomain: "trabzonimece-d3fba.firebaseapp.com",
  projectId: "trabzonimece-d3fba",
  storageBucket: "trabzonimece-d3fba.firebasestorage.app",
  messagingSenderId: "7645930007",
  appId: "1:7645930007:web:adecb5ff4ab3fd27ee7252",
  measurementId: "G-5T7NHK61BH"
};
  `;

  return (
    <div className="bg-slate-100 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white p-8 rounded-xl shadow-2xl border-t-8 border-red-500">
        <div className="flex items-center gap-4 mb-6">
            <div className="bg-red-100 p-3 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-800">Firebase Yapılandırması Eksik</h1>
        </div>
        
        <div className="prose prose-lg max-w-none text-slate-700 space-y-4">
          <p>
            Uygulamanın çalışabilmesi için Firebase veritabanı ile bağlantı kurması gerekmektedir. Ancak, bağlantı bilgileri henüz ayarlanmamış görünüyor.
          </p>
          <p>
            Lütfen aşağıdaki adımları izleyerek yapılandırmayı tamamlayın:
          </p>
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Firebase Console</a>'u açın ve projenizi seçin.
            </li>
            <li>
              Proje Ayarları'na gidin (dişli ikonuna tıklayın <span className="font-mono text-sm bg-slate-200 px-1 rounded">&gt;</span> Project settings).
            </li>
            <li>
              "Genel" (General) sekmesinde, "Uygulamalarım" (My apps) bölümüne gelin ve web uygulamanızı bulun.
            </li>
            <li>
              "Firebase SDK snippet" altındaki "Config" seçeneğini seçin.
            </li>
            <li>
              Orada göreceğiniz <strong>`firebaseConfig`</strong> nesnesini kopyalayın.
            </li>
            <li>
              Projenizdeki <strong className="font-mono text-sm bg-slate-200 px-1.5 py-0.5 rounded">`firebase.ts`</strong> dosyasını açın ve içeriğini kopyaladığınız bilgilerle değiştirin.
            </li>
          </ol>
          <p>
            Dosyanızın içeriği aşağıdaki gibi görünmelidir:
          </p>
          <pre className="bg-slate-800 text-white p-4 rounded-md text-sm overflow-x-auto">
            <code>
              {codeSnippet.trim()}
            </code>
          </pre>
          <p>
            Bu işlemi tamamladıktan sonra sayfayı yenileyin.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FirebaseConfigErrorPage;
