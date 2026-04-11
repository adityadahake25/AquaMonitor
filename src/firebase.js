// firebase.js
import { getDatabase } from "firebase/database";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCVLJgD5xNnbhuE7L0RZs39uYiaryuf5_I",
  authDomain: "aquamonitor-6700d.firebaseapp.com",
  databaseURL:
    "https://aquamonitor-6700d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aquamonitor-6700d",
  storageBucket: "aquamonitor-6700d.firebasestorage.app",
  messagingSenderId: "813305874802",
  appId: "1:813305874802:web:3f04c32df17be2a853f5eb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
