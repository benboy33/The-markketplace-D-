import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";

export default function useAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
  }, []);

  const signInWithGoogle = () => signInWithPopup(auth, provider);
  const logout = () => signOut(auth);

  return { user, signInWithGoogle, logout };
}
