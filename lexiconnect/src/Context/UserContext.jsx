import { createContext, useState } from 'react';

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [usercontext, setUsercontext] = useState({
    name:"",
    email:""
    });

  return (
    <UserContext.Provider value={{ usercontext, setUsercontext}}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;