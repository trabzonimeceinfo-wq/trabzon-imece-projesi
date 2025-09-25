import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User, UserRole } from '../types';
// FIX: Switched to v8-compatible namespaced API calls provided by firebase/compat.
import { auth, db } from '../firebase';


interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, sifre: string) => Promise<User>;
  logout: () => Promise<void>;
  register: (userData: Omit<User, 'id' | 'rol'> & { sifre: string }, role?: UserRole) => Promise<User>;
  updateUserProfile: (updatedData: Partial<User>) => Promise<void>;
  sendPasswordResetEmail: (email: string) => Promise<void>;
  getUserById: (userId: string) => Promise<User | null>;
  getAllUsers: () => Promise<User[]>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // FIX: Use v8 namespaced syntax for onAuthStateChanged
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        // FIX: Use v8 namespaced syntax for Firestore document access
        const userDoc = await db.collection('users').doc(firebaseUser.uid).get();
        if (userDoc.exists) {
          setUser({ id: firebaseUser.uid, ...userDoc.data() } as User);
        } else {
          // FIX: Use v8 namespaced syntax for signOut
          await auth.signOut();
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, sifre: string): Promise<User> => {
    // FIX: Use v8 namespaced syntax for signInWithEmailAndPassword
    const userCredential = await auth.signInWithEmailAndPassword(email, sifre);
    if (!userCredential.user) {
        throw new Error("Authentication failed, user not found.");
    }
    // FIX: Use v8 namespaced syntax for Firestore document access
    const userDoc = await db.collection('users').doc(userCredential.user.uid).get();
    if (userDoc.exists) {
      const userData = { id: userCredential.user.uid, ...userDoc.data() } as User;
      setUser(userData);
      return userData;
    } else {
      throw new Error("Kullanıcı veritabanında bulunamadı.");
    }
  };

  const logout = async () => {
    // FIX: Use v8 namespaced syntax for signOut
    await auth.signOut();
    setUser(null);
  };
  
  const register = async (userData: Omit<User, 'id' | 'rol'> & { sifre: string }, role: UserRole = UserRole.Customer): Promise<User> => {
    // FIX: Use v8 namespaced syntax for createUserWithEmailAndPassword
    const userCredential = await auth.createUserWithEmailAndPassword(userData.email, userData.sifre);
    if (!userCredential.user) {
        throw new Error("User creation failed.");
    }
    const newUser: User = {
        id: userCredential.user.uid,
        ad_soyad: userData.ad_soyad,
        email: userData.email,
        telefon: userData.telefon,
        profil_foto: userData.profil_foto,
        rol: role,
    };
    
    // FIX: Use v8 namespaced syntax for Firestore document access
    await db.collection('users').doc(newUser.id).set({
      ad_soyad: newUser.ad_soyad,
      email: newUser.email,
      telefon: newUser.telefon,
      profil_foto: newUser.profil_foto,
      rol: newUser.rol,
    });

    setUser(newUser);
    return newUser;
  };

  const updateUserProfile = async (updatedData: Partial<User>) => {
    if (!user) throw new Error("Güncelleme yapmak için giriş yapmalısınız.");
    
    // FIX: Use v8 namespaced syntax for Firestore document access
    const userDocRef = db.collection('users').doc(user.id);
    await userDocRef.update(updatedData);
    
    setUser(prev => prev ? { ...prev, ...updatedData } : null);
  };

  const sendPasswordResetEmail = async (email: string) => {
    // FIX: Use v8 namespaced syntax for sendPasswordResetEmail
    await auth.sendPasswordResetEmail(email);
  };
  
  const getUserById = async (userId: string): Promise<User | null> => {
    // FIX: Use v8 namespaced syntax for Firestore document access
    const userDoc = await db.collection("users").doc(userId).get();
    if (userDoc.exists) {
      return { id: userId, ...userDoc.data() } as User;
    }
    return null;
  };

  const getAllUsers = async (): Promise<User[]> => {
    // FIX: Use v8 namespaced syntax for Firestore collection access
    const usersCollection = db.collection("users");
    const userSnapshot = await usersCollection.get();
    return userSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  };


  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout, 
      register, 
      updateUserProfile, 
      sendPasswordResetEmail,
      getUserById,
      getAllUsers
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};