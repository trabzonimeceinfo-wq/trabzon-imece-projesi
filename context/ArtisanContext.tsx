import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { ArtisanProfile, OnayDurumu } from '../types';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db } from '../firebase';

interface ArtisanContextType {
  artisans: ArtisanProfile[];
  addArtisan: (newArtisanData: Omit<ArtisanProfile, 'id'>) => Promise<void>;
  updateArtisanStatus: (artisanId: string, status: OnayDurumu) => Promise<void>;
}

const ArtisanContext = createContext<ArtisanContextType | undefined>(undefined);

export const ArtisanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);

  useEffect(() => {
    // FIX: Use v8 namespaced syntax for collection and onSnapshot.
    const q = db.collection("artisans");
    const unsubscribe = q.onSnapshot((querySnapshot) => {
      const artisansData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ArtisanProfile[];
      setArtisans(artisansData);
    });

    return () => unsubscribe();
  }, []);


  const addArtisan = async (newArtisanData: Omit<ArtisanProfile, 'id'>) => {
    // FIX: Use v8 namespaced syntax for adding a document.
    await db.collection("artisans").add(newArtisanData);
  };


  const updateArtisanStatus = async (artisanId: string, status: OnayDurumu) => {
    // FIX: Use v8 namespaced syntax for updating a document.
    const artisanDocRef = db.collection('artisans').doc(artisanId);
    await artisanDocRef.update({
        onay_durumu: status,
        isVerified: status === OnayDurumu.Onaylandi,
    });
  };

  return (
    <ArtisanContext.Provider value={{ artisans, addArtisan, updateArtisanStatus }}>
      {children}
    </ArtisanContext.Provider>
  );
};

export const useArtisan = () => {
  const context = useContext(ArtisanContext);
  if (context === undefined) {
    throw new Error('useArtisan must be used within an ArtisanProvider');
  }
  return context;
};