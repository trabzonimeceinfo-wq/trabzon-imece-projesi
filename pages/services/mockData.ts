
import { User, ArtisanProfile, Review, JobPosting, UserRole, Message, OnayDurumu, Bid } from '../../types';

export const MOCK_USERS: User[] = [
  // FIX: Changed numeric IDs to strings to match type definitions.
  { id: '1', ad_soyad: 'Ahmet Yılmaz', email: 'ahmet@usta.com', telefon: '5321234567', rol: UserRole.Artisan },
  { id: '2', ad_soyad: 'Mehmet Kaya', email: 'mehmet@usta.com', telefon: '5421234568', rol: UserRole.Artisan },
  { id: '3', ad_soyad: 'Hasan Demir', email: 'hasan@usta.com', telefon: '5551234569', rol: UserRole.Artisan },
  { id: '4', ad_soyad: 'Mustafa Çelik', email: 'mustafa@usta.com', telefon: '5331234570', rol: UserRole.Artisan },
  { id: '5', ad_soyad: 'Zeynep Arslan', email: 'zeynep@musteri.com', telefon: '5441234571', rol: UserRole.Customer, profil_foto: 'https://picsum.photos/seed/zeynep/200' },
  { id: '6', ad_soyad: 'Fatma Şahin', email: 'fatma@musteri.com', telefon: '5351234572', rol: UserRole.Customer, profil_foto: 'https://picsum.photos/seed/fatma/200' },
  { id: '7', ad_soyad: 'Ayşe Güneş', email: 'ayse@usta.com', telefon: '5361234573', rol: UserRole.Artisan },
  { id: '100', ad_soyad: 'Admin', email: 'admin@trabzonimece.com', telefon: '5000000000', rol: UserRole.Admin },
];

export const MOCK_ARTISANS: ArtisanProfile[] = [
  {
    // FIX: Changed numeric IDs to strings to match type definitions.
    id: '1',
    kullanici_id: '1',
    ad_soyad: 'Ahmet Yılmaz',
    profil_foto: 'https://picsum.photos/seed/ahmet/200',
    hakkinda_metni: '15 yıllık tecrübemle Ortahisar ve çevresinde tüm sıhhi tesisat işleriniz itina ile yapılır. 7/24 hizmetinizdeyim.',
    hizmet_detaylari: 'Musluk tamirinden, klozet montajına, su kaçağı tespitinden komple daire tesisatı yenilemeye kadar geniş bir yelpazede hizmet sunuyorum. En modern cihazlarla kırmadan dökmeden su kaçağı tespiti yapıyorum. Tıkanıklık açma ve petek temizliği konularında da profesyonel çözümler sağlıyorum.',
    ana_kategori: 'Sıhhi Tesisat',
    alt_uzmanliklar: ['Musluk tamiri', 'Gider açma', 'Su kaçağı tespiti', 'Kalorifer petek temizliği'],
    hizmet_verilen_ilceler: ['Ortahisar', 'Yomra', 'Akçaabat'],
    puan: 4.8,
    yorum_sayisi: 25,
    onay_durumu: OnayDurumu.Onaylandi,
    isVerified: true,
    galeri: ['https://picsum.photos/seed/work1/600/400', 'https://picsum.photos/seed/work2/600/400', 'https://picsum.photos/seed/work3/600/400'],
  },
  {
    // FIX: Changed numeric IDs to strings to match type definitions.
    id: '2',
    kullanici_id: '2',
    ad_soyad: 'Mehmet Kaya',
    profil_foto: 'https://picsum.photos/seed/mehmet/200',
    hakkinda_metni: 'Trabzon geneli elektrik arızaları, yeni tesisat kurulumu, avize ve priz montajı gibi işleriniz için güvenilir hizmet.',
    hizmet_detaylari: 'Ev ve iş yerleriniz için komple elektrik tesisatı kurulumu, sigorta kutusu yenileme, kaçak akım rölesi montajı, avize, spot ve LED aydınlatma sistemleri kurulumu yapmaktayım. İnternet ve telefon hattı arızalarına da bakıyorum.',
    ana_kategori: 'Elektrik',
    alt_uzmanliklar: ['Sigorta arızası', 'Avize montajı', 'Priz takma', 'İnternet kablosu çekme'],
    hizmet_verilen_ilceler: ['Ortahisar', 'Akçaabat', 'Maçka', 'Sürmene'],
    puan: 4.9,
    yorum_sayisi: 38,
    onay_durumu: OnayDurumu.Onaylandi,
    isVerified: true,
    galeri: ['https://picsum.photos/seed/work4/600/400', 'https://picsum.photos/seed/work5/600/400'],
  },
  {
    // FIX: Changed numeric IDs to strings to match type definitions.
    id: '3',
    kullanici_id: '3',
    ad_soyad: 'Hasan Demir',
    profil_foto: 'https://picsum.photos/seed/hasan/200',
    hakkinda_metni: 'İç ve dış cephe boya-badana işleriniz, kaliteli malzeme ve temiz işçilikle yapılır. Renk seçimi konusunda yardımcı olunur.',
    hizmet_detaylari: 'Plastik boya, saten boya, yağlı boya uygulamaları, duvar kağıdı sökme ve uygulama, alçı sıva tamiratları ve kartonpiyer işlerinizde hizmetinizdeyim. Eşyalarınızı özenle koruyarak, temiz ve titiz bir çalışma prensibiyle çalışıyorum.',
    ana_kategori: 'Boya-Badana',
    alt_uzmanliklar: ['İç cephe boya', 'Dış cephe boya', 'Alçıpan', 'Kartonpiyer'],
    hizmet_verilen_ilceler: ['Ortahisar', 'Yomra'],
    puan: 4.6,
    yorum_sayisi: 15,
    onay_durumu: OnayDurumu.Onaylandi,
    isVerified: false,
    galeri: ['https://picsum.photos/seed/work6/600/400', 'https://picsum.photos/seed/work7/600/400'],
  },
  {
    // FIX: Changed numeric IDs to strings to match type definitions.
    id: '4',
    kullanici_id: '4',
    ad_soyad: 'Mustafa Çelik',
    profil_foto: 'https://picsum.photos/seed/mustafa/200',
    hakkinda_metni: 'Her türlü mobilya montajı, demontajı ve tamiri işleriniz için profesyonel hizmet sunuyorum.',
    hizmet_detaylari: 'İKEA, Koçtaş, Bellona gibi markaların yanı sıra özel üretim mobilyalarınızın da montajını yapıyorum. Gardırop, mutfak dolabı, TV ünitesi, yatak odası takımı kurulumu ve sökümü, kapak ve menteşe tamiri gibi tüm işleriniz için arayabilirsiniz.',
    ana_kategori: 'Mobilya Montajı',
    alt_uzmanliklar: ['Dolap kurulumu', 'Yatak odası montajı', 'Mutfak dolabı tamiri'],
    hizmet_verilen_ilceler: ['Ortahisar', 'Akçaabat', 'Arsin'],
    puan: 5.0,
    yorum_sayisi: 42,
    onay_durumu: OnayDurumu.Onaylandi,
    isVerified: false,
    galeri: ['https://picsum.photos/seed/work8/600/400', 'https://picsum.photos/seed/work9/600/400', 'https://picsum.photos/seed/work10/600/400'],
  },
   {
    // FIX: Changed numeric IDs to strings to match type definitions.
    id: '5',
    kullanici_id: '7',
    ad_soyad: 'Ayşe Güneş',
    profil_foto: 'https://picsum.photos/seed/ayse/200',
    hakkinda_metni: 'Kombi bakımı ve onarımı konusunda uzmanım. Başvurumun onaylanmasını bekliyorum.',
    hizmet_detaylari: 'Tüm marka ve model kombilerin yıllık periyodik bakımı, arıza tespiti ve onarımı, petek temizliği gibi konularda hizmet vermekteyim. Onay sürecim tamamlandığında sizlere hizmet vermekten mutluluk duyarım.',
    ana_kategori: 'Kombi Servisi',
    alt_uzmanliklar: ['Petek temizliği', 'Kombi arıza tespiti', 'Yıllık bakım'],
    hizmet_verilen_ilceler: ['Ortahisar'],
    puan: 0,
    yorum_sayisi: 0,
    onay_durumu: OnayDurumu.Beklemede,
    isVerified: false,
    galeri: [],
  },
];

export const MOCK_REVIEWS: Review[] = [
  // FIX: Changed numeric IDs to strings to match type definitions.
  { id: '1', usta_id: '1', jobPostingId: '1', musteri_id: '5', musteri_adi: 'Zeynep Arslan', puan: 5, yorum_metni: 'Ahmet Bey çok hızlı bir şekilde sorunumuzu çözdü, çok memnun kaldık. Kesinlikle tavsiye ederim.', tarih: '2024-05-15T10:00:00Z' },
  { id: '2', usta_id: '1', jobPostingId: '2', musteri_id: '6', musteri_adi: 'Fatma Şahin', puan: 4, yorum_metni: 'İşini temiz yaptı, teşekkürler.', tarih: '2024-05-12T11:00:00Z' },
  { id: '3', usta_id: '2', jobPostingId: '3', musteri_id: '5', musteri_adi: 'Zeynep Arslan', puan: 5, yorum_metni: 'Mehmet Usta işinin ehli, sigorta problemimizi hemen halletti.', tarih: '2024-05-10T12:00:00Z' },
  { id: '4', usta_id: '4', jobPostingId: '4', musteri_id: '6', musteri_adi: 'Fatma Şahin', puan: 5, yorum_metni: 'Mustafa Bey efsane bir usta. Tüm gardropları 2 saatte kurdu, inanılmaz.', tarih: '2024-05-09T13:00:00Z' },
];

export const MOCK_JOB_POSTINGS: JobPosting[] = [
    // FIX: Changed numeric IDs to strings to match type definitions.
    { id: '1', musteri_id: '5', musteri_adi: 'Zeynep A.', baslik: 'Mutfak Musluğu Damlatıyor', aciklama: 'Mutfak evyesindeki musluk sürekli damlatıyor, tamir edilmesi gerekiyor. Markası ECA. Acil yardım lütfen.', kategori: 'Sıhhi Tesisat', ilce: 'Ortahisar', durum: 'aktif', tarih: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), teklif_sayisi: 2 },
    { id: '2', musteri_id: '6', musteri_adi: 'Fatma Ş.', baslik: 'Salon Avize Montajı', aciklama: 'Yeni aldığım avizenin salona montajı yapılacak. Eski avize sökülecek. Tavan yüksekliği standart.', kategori: 'Elektrik', ilce: 'Yomra', durum: 'aktif', tarih: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), teklif_sayisi: 1 },
    { id: '3', musteri_id: '5', musteri_adi: 'Zeynep A.', baslik: 'Çocuk Odası Boyanacak', aciklama: '15 metrekarelik çocuk odasının duvarları açık mavi renge boyanacak. Boya bizden, işçilik sizden.', kategori: 'Boya-Badana', ilce: 'Ortahisar', durum: 'tamamlandı', tarih: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '4', musteri_id: '6', musteri_adi: 'Fatma Ş.', baslik: 'Balkon Fayansları Yenilenecek', aciklama: 'Yaklaşık 10 metrekarelik balkonun yer fayansları sökülüp yenileri döşenecek. Malzeme seçimi konusunda usta ile görüşmek isterim.', kategori: 'Fayans & Seramik', ilce: 'Akçaabat', durum: 'aktif', tarih: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), teklif_sayisi: 0 },
    { id: '5', musteri_id: '5', musteri_adi: 'Zeynep A.', baslik: 'Yeni TV Ünitesi Kurulumu', aciklama: 'İnternetten aldığım demonte TV ünitesinin kurulumu yapılacak. Kılavuzu ve tüm parçaları mevcut.', kategori: 'Mobilya Montajı', ilce: 'Ortahisar', durum: 'aktif', tarih: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), teklif_sayisi: 0 },
];

export const MOCK_BIDS: Bid[] = [
    // FIX: Changed numeric IDs to strings to match type definitions.
    { id: '1', jobPostingId: '1', artisanId: '1', amount: 250, message: 'Merhaba, sorunu hızlıca çözebilirim. Malzeme dahil fiyattır.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), status: 'beklemede' },
    { id: '2', jobPostingId: '1', artisanId: '2', amount: 220, message: 'Bu işi daha uygun fiyata yapabilirim, tecrübem var.', timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(), status: 'beklemede' },
    { id: '3', jobPostingId: '2', artisanId: '2', amount: 300, message: 'Avize montajı konusunda uzmanım, güvenle teslim edebilirsiniz.', timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), status: 'beklemede' },
];

export const MOCK_MESSAGES: Message[] = [
    // FIX: Changed numeric IDs to strings to match type definitions.
    { id: '1', senderId: '5', receiverId: '1', content: 'Merhaba Ahmet Bey, mutfak musluğum su sızdırıyor. Yardımcı olabilir misiniz?', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), read: true },
    { id: '2', senderId: '1', receiverId: '5', content: 'Elbette Zeynep Hanım, yarın öğleden sonra uygunum. Adresinizi alabilir miyim?', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), read: true },
    { id: '3', senderId: '5', receiverId: '1', content: 'Harika, adresim Ortahisar, Pelitli Mahallesi, No: 15.', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), read: false },
    { id: '4', senderId: '6', receiverId: '2', content: 'Mehmet Bey, sigorta kutusunda bir sorun var sanırım. Bakabilir misiniz?', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), read: false },
    { id: '5', senderId: '2', receiverId: '6', content: 'Merhaba Fatma Hanım. Tabii ki, bugün içinde uğrayabilirim.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), read: true },
];
