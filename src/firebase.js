import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, serverTimestamp } from "firebase/firestore";

// ✔️ Your actual Firebase config (already verified)
const firebaseConfig = {
  apiKey: "AIzaSyCf97_V_osOrGVis9uej_xJSKxkml8G1EQ",
  authDomain: "aj-b-8480c.firebaseapp.com",
  projectId: "aj-b-8480c",
  storageBucket: "aj-b-8480c.appspot.com",
  messagingSenderId: "847777442686",
  appId: "1:847777442686:web:8a50a01baa40f06912212f",
  measurementId: "G-4FWSM5145E"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export services we need in the app
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const serverTs = serverTimestamp;
