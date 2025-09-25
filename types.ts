export enum UserRole {
  Visitor = 'ziyaretci',
  Customer = 'musteri',
  Artisan = 'usta',
  Admin = 'admin',
}

export enum OnayDurumu {
  Beklemede = 0,
  Onaylandi = 1,
  Reddedildi = 2,
}

export interface User {
  id: string; // Firebase Auth UID
  ad_soyad: string;
  email: string;
  telefon: string;
  rol: UserRole;
  profil_foto?: string;
}

export interface ArtisanProfile {
  id: string; // Firestore Document ID
  kullanici_id: string; // Firebase Auth UID
  ad_soyad: string;
  profil_foto: string;
  hakkinda_metni: string;
  hizmet_detaylari: string;
  ana_kategori: string;
  alt_uzmanliklar: string[];
  hizmet_verilen_ilceler: string[];
  puan: number;
  yorum_sayisi: number;
  onay_durumu: OnayDurumu; 
  isVerified?: boolean;
  galeri: string[];
}

export interface Review {
  id: string; // Firestore Document ID
  usta_id: string; // Artisan's Firestore Document ID
  jobPostingId: string; // The ID of the job this review is for
  musteri_id: string; // Customer's Firebase Auth UID
  musteri_adi: string;
  puan: number;
  yorum_metni: string;
  tarih: string; // ISO string
}

export interface JobPosting {
  id: string; // Firestore Document ID
  musteri_id: string; // Customer's Firebase Auth UID
  musteri_adi: string;
  baslik: string;
  aciklama: string;
  kategori: string;
  ilce: string;
  durum: 'aktif' | 'tamamlandı';
  tarih: string; // ISO string
  teklif_sayisi?: number;
}

export interface Message {
  id: string; // Firestore Document ID
  senderId: string; // Sender's Firebase Auth UID
  receiverId: string; // Receiver's Firebase Auth UID
  content: string;
  timestamp: string; // ISO string
  read: boolean;
}

export interface Bid {
  id: string; // Firestore Document ID
  jobPostingId: string;
  artisanId: string; // This is the user ID (UID) of the artisan
  amount: number;
  message: string;
  timestamp: string;
  status: 'beklemede' | 'onaylandı' | 'reddedildi';
}

export interface Notification {
  id: string; // Firestore Document ID
  userId: string; // The user who receives the notification
  message: string;
  link?: string; // Optional link to navigate to, e.g., '/is-ilani/123'
  timestamp: string; // ISO string
  read: boolean;
}
