
import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../services/firebase';

interface AuthContextType {
  currentUser: any | null; // Typed as any to avoid v8/v9 type conflicts in this context
  loading: boolean;
  logout: () => Promise<void>;
  updateUser: (name: string) => Promise<void>;
  removeAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase v8 listener
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const logout = async () => {
    await auth.signOut();
  };

  const updateUser = async (name: string) => {
    if (auth.currentUser) {
      await auth.currentUser.updateProfile({ displayName: name });
      // Force refresh user state
      setCurrentUser({ ...auth.currentUser });
    }
  };

  const removeAccount = async () => {
    if (auth.currentUser) {
      await auth.currentUser.delete();
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, logout, updateUser, removeAccount }}>
      {!loading && children}
      {loading && (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-950">
           <div className="w-16 h-16 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin shadow-2xl shadow-emerald-500/20"></div>
        </div>
      )}
    </AuthContext.Provider>
  );
};
