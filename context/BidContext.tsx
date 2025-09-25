

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Bid, JobPosting, UserRole } from '../types';
import { useAuth } from '../components/AuthContext';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db, firebase } from '../firebase';
import { useNotification } from './NotificationContext';

interface BidContextType {
  bids: Bid[];
  addBid: (newBidData: Omit<Bid, 'id' | 'timestamp' | 'status' | 'artisanId'>, jobPosting: JobPosting) => Promise<void>;
  acceptBid: (bidToAccept: Bid, jobPosting: JobPosting) => Promise<void>;
  rejectBid: (bidToReject: Bid, jobPosting: JobPosting) => Promise<void>;
}

const BidContext = createContext<BidContextType | undefined>(undefined);

export const BidProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [bids, setBids] = useState<Bid[]>([]);
  const { addNotification } = useNotification();

  useEffect(() => {
    // FIX: Use v8 namespaced syntax for collection and onSnapshot.
    const q = db.collection("bids");
    const unsubscribe = q.onSnapshot((querySnapshot) => {
        const bidsData: Bid[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            bidsData.push({
                id: doc.id,
                ...data,
                timestamp: data.timestamp?.toDate().toISOString() || new Date().toISOString()
            } as Bid);
        });
        setBids(bidsData);
    });

    return () => unsubscribe();
  }, []);


  const addBid = async (newBidData: Omit<Bid, 'id' | 'timestamp' | 'status' | 'artisanId'>, jobPosting: JobPosting) => {
    if (!user || user.rol !== UserRole.Artisan) {
        throw new Error("Only artisans can place bids.");
    }
    // FIX: Use v8 namespaced syntax for adding a document.
    const bidsCollection = db.collection("bids");
    await bidsCollection.add({
       ...newBidData,
      artisanId: user.id,
      status: 'beklemede',
      // FIX: Use v8 namespaced syntax for serverTimestamp.
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
    });

    await addNotification({
        userId: jobPosting.musteri_id,
        message: `"${jobPosting.baslik}" ilanınıza yeni bir teklif geldi.`,
        link: `/is-ilani/${jobPosting.id}`
    });
  };

  const acceptBid = async (bidToAccept: Bid, jobPosting: JobPosting) => {
    const batch = db.batch();

    // 1. Update the accepted bid
    const acceptedBidRef = db.collection('bids').doc(bidToAccept.id);
    batch.update(acceptedBidRef, { status: 'onaylandı' });
    
    // 2. Find and update other pending bids for the same job posting
    const otherBidsQuery = db.collection("bids")
        .where("jobPostingId", "==", jobPosting.id)
        .where("status", "==", "beklemede");
    
    const otherBidsSnapshot = await otherBidsQuery.get();
    
    const otherPendingBidsToReject = otherBidsSnapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() } as Bid))
        .filter(bid => bid.id !== bidToAccept.id);

    otherPendingBidsToReject.forEach(otherBid => {
        const otherBidRef = db.collection('bids').doc(otherBid.id);
        batch.update(otherBidRef, { status: 'reddedildi' });
    });

    // 3. Commit all database changes atomically
    await batch.commit();

    // 4. Send notifications after the data is consistent
    const notificationPromises: Promise<void>[] = [];

    // Notification for the accepted artisan
    notificationPromises.push(addNotification({
        userId: bidToAccept.artisanId,
        message: `Tebrikler! "${jobPosting.baslik}" ilanına yaptığınız teklif kabul edildi.`,
        link: `/is-ilani/${jobPosting.id}`
    }));

    // Notifications for the rejected artisans
    otherPendingBidsToReject.forEach(otherBid => {
        notificationPromises.push(addNotification({
            userId: otherBid.artisanId,
            message: `"${jobPosting.baslik}" ilanına yaptığınız teklif, başka bir teklif kabul edildiği için reddedildi.`,
            link: `/is-ilani/${jobPosting.id}`
        }));
    });
    
    await Promise.all(notificationPromises);
  };

  const rejectBid = async (bidToReject: Bid, jobPosting: JobPosting) => {
    const bidDocRef = db.collection('bids').doc(bidToReject.id);
    await bidDocRef.update({ status: 'reddedildi' });

    await addNotification({
        userId: bidToReject.artisanId,
        message: `"${jobPosting.baslik}" ilanına yaptığınız teklif reddedildi.`,
        link: `/is-ilani/${jobPosting.id}`
    });
  };
  
  const value = { bids, addBid, acceptBid, rejectBid };

  return (
    <BidContext.Provider value={value}>
      {children}
    </BidContext.Provider>
  );
};

export const useBid = () => {
  const context = useContext(BidContext);
  if (context === undefined) {
    throw new Error('useBid must be used within a BidProvider');
  }
  return context;
};