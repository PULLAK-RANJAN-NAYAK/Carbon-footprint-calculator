// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC8bHDpuA6HlA0wYTV5QUAVHLss2EbLW3c",
  authDomain: "carbon-footprint-demo.firebaseapp.com",
  projectId: "carbon-footprint-demo",
  storageBucket: "carbon-footprint-demo.firebasestorage.app",
  messagingSenderId: "462918552474",
  appId: "1:462918552474:web:ea8200f567e1a5eba38823"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
