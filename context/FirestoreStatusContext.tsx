import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { db } from '../firebase';

type FirestoreStatus = 'online' | 'offline' | 'connecting';

interface FirestoreStatusContextType {
  status: FirestoreStatus;
}

const FirestoreStatusContext = createContext<FirestoreStatusContextType | undefined>(undefined);

export const FirestoreStatusProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<FirestoreStatus>('connecting');

  useEffect(() => {
    // This effect runs once to set up the connection check and listener.
    let isMounted = true;

    // 1. Perform an initial, explicit check to get a quick online/offline status.
    const initialCheck = async () => {
      try {
        // A 'get' request with source: 'server' will fail immediately if offline.
        await db.collection('__connection_test__').doc('status').get({ source: 'server' });
        if (isMounted) {
          console.log("Firestore initial connection successful.");
          setStatus('online');
        }
      } catch (error: any) {
        // This is the most likely place to catch the '[code=unavailable]' error.
        console.error("Firestore initial connection failed. App is likely offline.", error);
        if (isMounted) {
          setStatus('offline');
        }
      }
    };

    initialCheck();

    // 2. Set up a snapshot listener to detect when the connection status changes (e.g., comes back online).
    const unsubscribe = db.collection('__connection_test__').doc('status')
      .onSnapshot(
        { includeMetadataChanges: true },
        (snapshot) => {
          // If we receive an update from the server (not from the local cache), we're online.
          if (isMounted && !snapshot.metadata.fromCache) {
            setStatus(currentStatus => {
                if (currentStatus !== 'online') {
                    console.log("Firestore connection restored. Status is now online.");
                    return 'online';
                }
                return currentStatus;
            });
          }
        },
        (error) => {
          console.warn("Firestore listener detected a connection issue:", error.code);
          if (isMounted && error.code === 'unavailable') {
            setStatus(currentStatus => {
                if (currentStatus !== 'offline') {
                    console.log("Firestore connection lost. Status is now offline.");
                    return 'offline';
                }
                return currentStatus;
            });
          }
        }
      );

    return () => {
      isMounted = false;
      unsubscribe();
    };
    // The empty dependency array ensures this effect runs only once on mount.
  }, []); 

  return (
    <FirestoreStatusContext.Provider value={{ status }}>
      {children}
    </FirestoreStatusContext.Provider>
  );
};

export const useFirestoreStatus = () => {
  const context = useContext(FirestoreStatusContext);
  if (context === undefined) {
    throw new Error('useFirestoreStatus must be used within a FirestoreStatusProvider');
  }
  return context;
};