import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDtbW005hpyg1Yatx9QKWurLaFBt59doaM",
  authDomain: "movieswebsite-7b029.firebaseapp.com",
  projectId: "movieswebsite-7b029",
  storageBucket: "movieswebsite-7b029.firebasestorage.app",
  messagingSenderId: "252563441661",
  appId: "1:252563441661:web:19ab06d440c706bec8fb94",
  measurementId: "G-DYHY128Y7B"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

