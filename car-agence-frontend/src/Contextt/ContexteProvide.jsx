import { createContext, useContext, useState, useEffect } from "react";

const StateContext = createContext({
  user: null,
  token: null,
  adminToken: null,
  setUser: () => {},
  setToken: () => {},
  setAdminToken: () => {}
});

export const ContextProvider = ({ children }) => {
  // Load user from sessionStorage
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem('USER');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, _setToken] = useState(sessionStorage.getItem('ACCESS_TOKEN'));
  const [adminToken, _setAdminToken] = useState(() => {
    return sessionStorage.getItem('ADMIN_TOKEN') || null;
  });

  // Save user to sessionStorage when it changes
  useEffect(() => {
    if (user) {
      sessionStorage.setItem('USER', JSON.stringify(user));
    } else {
      sessionStorage.removeItem('USER');
    }
  }, [user]);

  const setToken = (token) => {
    _setToken(token);
    if (token) {
      sessionStorage.setItem('ACCESS_TOKEN', token);
    } else {
      sessionStorage.removeItem('ACCESS_TOKEN');
    }
  };

  const setAdminToken = (token) => {
    _setAdminToken(token);
    if (token) {
      sessionStorage.setItem('ADMIN_TOKEN', token);
    } else {
      sessionStorage.removeItem('ADMIN_TOKEN');
    }
  };

  return (
    <StateContext.Provider value={{
      user,
      setUser,
      token,
      setToken,
      adminToken,
      setAdminToken
    }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
