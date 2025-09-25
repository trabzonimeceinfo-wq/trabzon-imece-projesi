import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { JobPosting } from '../types';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db, firebase } from '../firebase';


interface JobPostingContextType {
  jobPostings: JobPosting[];
  addJobPosting: (newPostingData: Omit<JobPosting, 'id' | 'durum' | 'tarih' | 'teklif_sayisi'>) => Promise<string>;
}

const JobPostingContext = createContext<JobPostingContextType | undefined>(undefined);

export const JobPostingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);

  useEffect(() => {
    // FIX: Use v8 namespaced syntax for collection and onSnapshot.
    const q = db.collection("jobPostings");
    const unsubscribe = q.onSnapshot((querySnapshot) => {
      const postingsData: JobPosting[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        postingsData.push({
            id: doc.id,
            ...data,
            tarih: data.tarih?.toDate().toISOString() || new Date().toISOString()
        } as JobPosting);
      });
      setJobPostings(postingsData);
    });

    return () => unsubscribe();
  }, []);

  const addJobPosting = async (newPostingData: Omit<JobPosting, 'id' | 'durum' | 'tarih' | 'teklif_sayisi'>): Promise<string> => {
    // FIX: Use v8 namespaced syntax for adding a document.
    const docRef = await db.collection("jobPostings").add({
      ...newPostingData,
      durum: 'aktif',
      // FIX: Use v8 namespaced syntax for serverTimestamp.
      tarih: firebase.firestore.FieldValue.serverTimestamp(),
      teklif_sayisi: 0,
    });
    return docRef.id;
  };

  return (
    <JobPostingContext.Provider value={{ jobPostings, addJobPosting }}>
      {children}
    </JobPostingContext.Provider>
  );
};

export const useJobPosting = () => {
  const context = useContext(JobPostingContext);
  if (context === undefined) {
    throw new Error('useJobPosting must be used within a JobPostingProvider');
  }
  return context;
};