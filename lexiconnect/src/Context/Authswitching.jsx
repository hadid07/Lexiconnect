import { createContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authswitch, setAuthswitch] = useState('login');

  return (
    <AuthContext.Provider value={{ authswitch, setAuthswitch}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
