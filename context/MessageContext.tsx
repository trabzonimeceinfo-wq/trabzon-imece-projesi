
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Message } from '../types';
import { useAuth } from '../components/AuthContext';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { db, firebase } from '../firebase';


interface MessageContextType {
  messages: Message[];
  unreadCount: number;
  sendMessage: (newMessage: { receiverId: string; content: string }) => Promise<void>;
  markConversationAsRead: (otherUserId: string) => Promise<void>;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) {
      setMessages([]);
      return;
    }
    
    // FIX: Use v8 namespaced syntax for Firestore queries.
    const messagesCollection = db.collection("messages");
    const sentQuery = messagesCollection.where("senderId", "==", user.id);
    const receivedQuery = messagesCollection.where("receiverId", "==", user.id);
    
    const allMessages: { [id: string]: Message } = {};
    let sentMessages: Message[] = [];
    let receivedMessages: Message[] = [];

    const updateAndSortMessages = () => {
      sentMessages.forEach(m => allMessages[m.id] = m);
      receivedMessages.forEach(m => allMessages[m.id] = m);
      const sortedMessages = Object.values(allMessages).sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      setMessages(sortedMessages);
    };
    
    // FIX: Use v8 namespaced syntax for onSnapshot listener.
    const unsubSent = sentQuery.onSnapshot(snapshot => {
        sentMessages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), timestamp: doc.data().timestamp?.toDate().toISOString() || new Date().toISOString() } as Message));
        updateAndSortMessages();
    });

    const unsubReceived = receivedQuery.onSnapshot(snapshot => {
        receivedMessages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), timestamp: doc.data().timestamp?.toDate().toISOString() || new Date().toISOString() } as Message));
        updateAndSortMessages();
    });

    return () => {
      unsubSent();
      unsubReceived();
    };
  }, [user]);

  useEffect(() => {
    if (user) {
      const count = messages.filter(
        msg => msg.receiverId === user.id && !msg.read
      ).length;
      setUnreadCount(count);
    } else {
      setUnreadCount(0);
    }
  }, [messages, user]);

  const sendMessage = async ({ receiverId, content }: { receiverId: string; content: string }) => {
    if (!user) throw new Error("User must be logged in to send a message.");
    // FIX: Use v8 namespaced syntax for adding a document.
    const messagesCollection = db.collection("messages");
    await messagesCollection.add({
      senderId: user.id,
      receiverId,
      content,
      // FIX: Use v8 namespaced syntax for serverTimestamp.
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      read: false,
    });
  };

  const markConversationAsRead = async (otherUserId: string) => {
    if (!user) return;
    
    const unreadMessages = messages.filter(
      msg => msg.receiverId === user.id && msg.senderId === otherUserId && !msg.read
    );

    for (const msg of unreadMessages) {
        // FIX: Use v8 namespaced syntax for updating a document.
        const msgDocRef = db.collection('messages').doc(msg.id);
        await msgDocRef.update({ read: true });
    }
  };
  
  const value = { messages, unreadCount, sendMessage, markConversationAsRead };

  return (
    <MessageContext.Provider value={value}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (context === undefined) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
};