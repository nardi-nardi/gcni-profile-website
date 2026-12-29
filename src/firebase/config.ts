import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Config web Firebase memang publik; datanya dijaga oleh firestore.rules
const firebaseConfig = {
  apiKey: "AIzaSyBhIGp4shv4QQEbGrBdS9W-RiK0reYpnEs",
  authDomain: "gcni-backend.firebaseapp.com",
  projectId: "gcni-backend",
  storageBucket: "gcni-backend.firebasestorage.app",
  messagingSenderId: "458239032551",
  appId: "1:458239032551:web:a8cb320219282df699f642"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, db, auth, googleProvider };
