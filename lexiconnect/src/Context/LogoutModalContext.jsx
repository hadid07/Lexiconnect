import { createContext, useState } from 'react';

const LogoutModalContext = createContext();

export const LogoutModalProvider = ({ children }) => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <LogoutModalContext.Provider value={{ showLogoutModal, setShowLogoutModal }}>
      {children}
    </LogoutModalContext.Provider>
  );
};

export default LogoutModalContext;
