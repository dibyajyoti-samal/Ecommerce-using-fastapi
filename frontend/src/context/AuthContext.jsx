import { createContext, useContext, useState } from "react";

// The backend has no login/token endpoint yet, so "signed in" simply means
// "registered on this browser". Swap this for real JWT handling later.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });

  const signIn = (u) => { setUser(u); localStorage.setItem("user", JSON.stringify(u)); };
  const signOut = () => { setUser(null); localStorage.removeItem("user"); };

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
