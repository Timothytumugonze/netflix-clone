
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCabkGE2EqRBNk07dXv1ZLqK1rywBkdwzI",
  authDomain: "netflix-clone-ef5d0.firebaseapp.com",
  projectId: "netflix-clone-ef5d0",
  storageBucket: "netflix-clone-ef5d0.firebasestorage.app",
  messagingSenderId: "564412591937",
  appId: "1:564412591937:web:739aac4ce290c292593bc0",
  measurementId: "G-TKYC1YHK1F",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);