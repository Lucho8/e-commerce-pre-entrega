import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"; 
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyCZqG6vkyZg5F8wCRZXlU1d74xU7D_eLyw",
  authDomain: "e-commerce-66d46.firebaseapp.com",
  projectId: "e-commerce-66d46",
  storageBucket: "e-commerce-66d46.firebasestorage.app",
  messagingSenderId: "324672356275",
  appId: "1:324672356275:web:5bc339e4b680922dbe15c6",
  measurementId: "G-LDE16XNLS4",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app); 