
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYFJx2c61qyRC5PldpIBCSCH7XmI9RhKM",
  authDomain: "sathya-enterprises-pos.firebaseapp.com",
  projectId: "sathya-enterprises-pos",
  storageBucket: "sathya-enterprises-pos.firebasestorage.app",
  messagingSenderId: "1043914937181",
  appId: "1:1043914937181:web:b11d50e17473323dc64eb4",
  measurementId: "G-21EM3KYK1H"
};"",
  authDomain: "sathya-enterprises-pos.firebaseapp.com",
  projectId: "sathya-enterprises-pos",
  storageBucket: "sathya-enterprises-pos.firebasestorage.app",
  messagingSenderId: "1043914937181",
  appId: "1:1043914937181:web:b11d50e17473323dc64eb4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch(console.error);
