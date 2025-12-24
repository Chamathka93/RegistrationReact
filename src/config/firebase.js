// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCkz_Ew0feRi9IY6Iz6xws8ubA_3uvIkTM",
  authDomain: "registration-withreact.firebaseapp.com",
  projectId: "registration-withreact",
  storageBucket: "registration-withreact.appspot.com", // FIXED
  messagingSenderId: "844643222763",
  appId: "1:844643222763:web:b7cfc592915d9321d96aae",
  measurementId: "G-RTLRWGHB8N" // optional
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
