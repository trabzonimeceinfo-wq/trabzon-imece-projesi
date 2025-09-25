
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Notification } from '../types';
import { useAuth } from '../components/AuthContext';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db, firebase } from '../firebase';


interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }
    
    // FIX: Use v8 namespaced syntax for Firestore queries.
    const notificationsCollection = db.collection("notifications");
    const q = notificationsCollection.where("userId", "==", user.id).orderBy("timestamp", "desc");
    
    // FIX: Use v8 namespaced syntax for onSnapshot listener.
    const unsubscribe = q.onSnapshot((querySnapshot) => {
      const notificationsData: Notification[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        notificationsData.push({
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate().toISOString() || new Date().toISOString()
        } as Notification);
      });
      setNotifications(notificationsData);
    });

    return () => unsubscribe();
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = async (notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    // FIX: Use v8 namespaced syntax for adding a document.
    await db.collection("notifications").add({
      ...notificationData,
      // FIX: Use v8 namespaced syntax for serverTimestamp.
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      read: false,
    });
  };

  const markAllAsRead = async () => {
    if (!user || unreadCount === 0) return;

    // FIX: Use v8 namespaced syntax for batch writes.
    const batch = db.batch();
    const unreadNotifs = notifications.filter(n => !n.read);

    unreadNotifs.forEach(notification => {
        const notifRef = db.collection('notifications').doc(notification.id);
        batch.update(notifRef, { read: true });
    });

    await batch.commit();
  };

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAllAsRead
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};