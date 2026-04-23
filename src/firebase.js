// firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA58x_qafgeeNbxZmQy-foip-c9Zl6hFbs",
  authDomain: "aquaculture-system-4fc12.firebaseapp.com",
  databaseURL:
    "https://aquaculture-system-4fc12-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aquaculture-system-4fc12",
  storageBucket: "aquaculture-system-4fc12.firebasestorage.app",
  messagingSenderId: "965282889588",
  appId: "1:965282889588:web:e3b70ef9c5304a3e3ff621",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
