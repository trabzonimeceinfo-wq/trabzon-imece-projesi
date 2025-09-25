import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Review, ArtisanProfile } from '../types';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db, firebase } from '../firebase';

interface ReviewContextType {
  reviews: Review[];
  addReview: (newReviewData: Omit<Review, 'id' | 'tarih'>) => Promise<void>;
  getReviewsForArtisan: (artisanId: string) => Review[];
  hasUserReviewedJob: (jobPostingId: string, userId: string) => boolean;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    // FIX: Use v8 namespaced syntax for collection and onSnapshot.
    const q = db.collection("reviews");
    const unsubscribe = q.onSnapshot((querySnapshot) => {
      const reviewsData: Review[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        reviewsData.push({
          id: doc.id,
          ...data,
          tarih: data.tarih?.toDate().toISOString() || new Date().toISOString(),
        } as Review);
      });
      setReviews(reviewsData);
    });

    return () => unsubscribe();
  }, []);

  const addReview = async (newReviewData: Omit<Review, 'id' | 'tarih'>) => {
    const artisanRef = db.collection('artisans').doc(newReviewData.usta_id);
    const reviewRef = db.collection('reviews').doc(); // Create a new ref for the review

    await db.runTransaction(async (transaction) => {
        const artisanDoc = await transaction.get(artisanRef);
        if (!artisanDoc.exists) {
            throw new Error("Artisan does not exist!");
        }

        const artisanData = artisanDoc.data() as ArtisanProfile;
        const oldPuan = artisanData.puan || 0;
        const oldYorumSayisi = artisanData.yorum_sayisi || 0;

        const newYorumSayisi = oldYorumSayisi + 1;
        // Calculate new average rating safely, avoiding division by zero
        const newPuan = ((oldPuan * oldYorumSayisi) + newReviewData.puan) / newYorumSayisi;

        // 1. Add the new review document
        transaction.set(reviewRef, {
            ...newReviewData,
            tarih: firebase.firestore.FieldValue.serverTimestamp(),
        });

        // 2. Update the artisan's profile with new rating and count
        transaction.update(artisanRef, {
            puan: newPuan,
            yorum_sayisi: newYorumSayisi,
        });
    });
  };
  
  const getReviewsForArtisan = (artisanId: string): Review[] => {
    return reviews.filter(r => r.usta_id === artisanId);
  };
  
  const hasUserReviewedJob = (jobPostingId: string, userId: string): boolean => {
      return reviews.some(r => r.jobPostingId === jobPostingId && r.musteri_id === userId);
  };

  return (
    <ReviewContext.Provider value={{ reviews, addReview, getReviewsForArtisan, hasUserReviewedJob }}>
      {children}
    </ReviewContext.Provider>
  );
};

export const useReview = () => {
  const context = useContext(ReviewContext);
  if (context === undefined) {
    throw new Error('useReview must be used within a ReviewProvider');
  }
  return context;
};