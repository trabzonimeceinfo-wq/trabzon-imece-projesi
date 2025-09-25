

import React, { useState, useMemo, useEffect, useRef } from 'react';
// FIX: Fix react-router-dom imports by using a namespace import.
import * as ReactRouterDOM from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useMessages } from '../context/MessageContext';
import { Message, User } from '../types';

// Helper function to format timestamps for the chat view
const formatMessageTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const timeString = date.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (date.toDateString() === today.toDateString()) {
    return timeString; // e.g., "14:30"
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return `Dün ${timeString}`; // e.g., "Dün 09:15"
  }

  // e.g., "15.05.2024 18:45"
  return `${date.toLocaleDateString('tr-TR')} ${timeString}`;
};


const MessagesPage: React.FC = () => {
  const { user, getAllUsers } = useAuth();
  const { messages, sendMessage, markConversationAsRead } = useMessages();
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  
  useEffect(() => {
    const fetchUsers = async () => {
        if (user) {
            const users = await getAllUsers();
            setAllUsers(users);
        }
    };
    fetchUsers();
  }, [user, getAllUsers]);


  const conversations = useMemo(() => {
    if (!user) return [];

    const conversationMap = new Map<string, Message[]>();

    messages.forEach(msg => {
      const senderId = String(msg.senderId);
      const receiverId = String(msg.receiverId);
      
      if (senderId === user.id || receiverId === user.id) {
        const otherUserId = senderId === user.id ? receiverId : senderId;
        if (!conversationMap.has(otherUserId)) {
          conversationMap.set(otherUserId, []);
        }
        conversationMap.get(otherUserId)!.push(msg);
      }
    });
    
    return Array.from(conversationMap.entries())
        .map(([otherUserId, msgs]) => {
            const sortedMsgs = msgs.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
            return {
                otherUserId,
                messages: sortedMsgs,
                lastMessage: sortedMsgs[sortedMsgs.length - 1],
                unreadCount: msgs.filter(m => m.receiverId === user.id && !m.read).length,
            }
        })
        .sort((a, b) => new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime());

  }, [messages, user]);

  useEffect(() => {
    if (conversations.length > 0 && activeConversationId === null) {
      setActiveConversationId(conversations[0].otherUserId);
    }
  }, [conversations, activeConversationId]);
  
   useEffect(() => {
    if (activeConversationId) {
      markConversationAsRead(activeConversationId);
    }
  }, [activeConversationId, messages, markConversationAsRead]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeConversationId]);

  // Note: The top-level user check has been removed.
  // The ProtectedRoute component now handles this authorization logic.
  // This component will only render if the user is logged in.
  
  const handleSelectConversation = (otherUserId: string) => {
    setActiveConversationId(otherUserId);
  };
  
  const handleReply = (e: React.FormEvent) => {
      e.preventDefault();
      if (replyContent.trim() && activeConversationId) {
          sendMessage({
              receiverId: activeConversationId,
              content: replyContent,
          });
          setReplyContent('');
      }
  }

  const getUserDetails = (userId: string): { name: string; avatar: string } => {
    const foundUser = allUsers.find(u => String(u.id) === userId);
    if (foundUser) {
      return {
        name: foundUser.ad_soyad,
        avatar: foundUser.profil_foto || `https://i.pravatar.cc/150?u=${userId}`,
      };
    }
    
    return { name: 'Bilinmeyen Kullanıcı', avatar: 'https://picsum.photos/seed/unknown/200' };
  };

  const activeConversation = conversations.find(c => c.otherUserId === activeConversationId);
  const activeConversationUserDetails = activeConversationId ? getUserDetails(activeConversationId) : null;

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Mesajlarım</h1>
      <div className="bg-white rounded-lg shadow-lg flex h-[70vh]">
        {/* Conversations List */}
        <aside className="w-1/3 border-r overflow-y-auto">
          {conversations.length > 0 ? conversations.map(convo => {
            const details = getUserDetails(convo.otherUserId);
            const isUnread = convo.unreadCount > 0;
            
            const nameClasses = isUnread ? 'font-bold text-gray-900' : 'font-semibold text-gray-800';
            const messageClasses = isUnread ? 'font-bold text-primary' : 'text-sm text-gray-500';

            let convoBgClass = 'bg-white';
            if (activeConversationId === convo.otherUserId) {
                convoBgClass = 'bg-blue-100';
            } else if (isUnread) {
                convoBgClass = 'bg-blue-50';
            }
            
            const lastMessagePrefix = user && String(convo.lastMessage.senderId) === user.id ? 'Siz: ' : '';

            return (
              <div
                key={convo.otherUserId}
                onClick={() => handleSelectConversation(convo.otherUserId)}
                className={`p-4 flex items-center cursor-pointer hover:bg-gray-100 transition-colors duration-200 border-b ${convoBgClass}`}
              >
                <img src={details.avatar} alt={details.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-baseline">
                    <h3 className={`${nameClasses} truncate`}>{details.name}</h3>
                     <span className={`text-xs flex-shrink-0 ml-2 ${isUnread ? 'text-primary font-bold' : 'text-gray-400'}`}>
                        {new Date(convo.lastMessage.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <p className={`${messageClasses} truncate`}>
                        {lastMessagePrefix}{convo.lastMessage.content}
                    </p>
                    {convo.unreadCount > 0 && (
                        <span className="bg-primary text-white text-[11px] font-bold rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 ml-2">
                          {convo.unreadCount}
                        </span>
                    )}
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="p-4 text-center text-gray-500 mt-4">
                Mesaj kutunuz boş.
            </div>
          )}
        </aside>

        {/* Message View */}
        <main className="w-2/3 flex flex-col">
          {activeConversation && activeConversationUserDetails ? (
            <>
              <div className="p-4 border-b flex items-center bg-gray-50">
                 <img src={activeConversationUserDetails.avatar} alt={activeConversationUserDetails.name} className="w-10 h-10 rounded-full object-cover mr-3" />
                <h2 className="text-xl font-bold">{activeConversationUserDetails.name}</h2>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-100">
                {activeConversation.messages.map(msg => {
                   const isMyMessage = user && String(msg.senderId) === user.id;
                   const formattedTimestamp = formatMessageTimestamp(msg.timestamp);
                   return (
                     <div key={msg.id} className={`flex flex-col ${isMyMessage ? 'items-end' : 'items-start'}`}>
                       <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${isMyMessage ? 'bg-primary text-white rounded-br-lg' : 'bg-white text-gray-800 shadow-sm rounded-bl-lg'}`}>
                         <p className="break-words">{msg.content}</p>
                       </div>
                       <p className="text-xs text-slate-500 mt-1.5 font-medium">
                         {isMyMessage && 'Siz · '}
                         {formattedTimestamp}
                       </p>
                     </div>
                   );
                })}
                 <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t bg-gray-50">
                <form onSubmit={handleReply} className="flex gap-4">
                  <input
                    type="text"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Bir mesaj yazın..."
                    className="flex-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button type="submit" className="bg-primary text-white rounded-full p-3 hover:bg-blue-800 transition-colors duration-200 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </button>
                </form>
              </div>
            </>
          ) : (
             <div className="flex-1 flex justify-center items-center text-gray-500">
                <div className="text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    <p className="mt-2">Görüntülemek için bir konuşma seçin.</p>
                </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MessagesPage;