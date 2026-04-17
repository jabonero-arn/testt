import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: any | null;
  profile: any | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  login: async () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for session
    const session = localStorage.getItem('admin_session');
    if (session) {
      const parsed = JSON.parse(session);
      setUser(parsed);
      setProfile({ role: 'admin', full_name: 'Barangay Administrator' });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Hardcoded credentials
    if (email === 'admin@test.com' && password === 'admin123') {
      const adminUser = { uid: 'hardcoded-admin', email };
      setUser(adminUser);
      setProfile({ role: 'admin', full_name: 'Barangay Administrator' });
      localStorage.setItem('admin_session', JSON.stringify(adminUser));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem('admin_session');
  };

  const isAdmin = profile?.role === 'admin' || profile?.role === 'official';

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
