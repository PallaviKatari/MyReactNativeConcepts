import React, {createContext, useState, useCallback} from 'react';

interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  logout: () => {},
});

export const AuthProvider = ({children}: any) => {
  const [user, setUser] = useState<any>(null);

  const login = useCallback(async (email: string, password: string) => {
    try {
      console.log('Trying login:', email, password);

      // ✅ USE THIS FOR iOS SIMULATOR
      const response = await fetch('http://127.0.0.1:3000/users');

      // ✅ USE THIS FOR ANDROID EMULATOR
      // const response = await fetch('http://10.0.2.2:3000/users');

      const users = await response.json();

      console.log('Users from server:', users);

      const matchedUser = users.find(
        (u: any) =>
          u.email === email.trim() &&
          u.password === password.trim(),
      );

      console.log('Matched User:', matchedUser);

      if (matchedUser) {
        setUser(matchedUser);
        return true;
      }

      return false;
    } catch (error) {
      console.log('Login error:', error);
      return false;
    }
  }, []);

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};