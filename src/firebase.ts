// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Вставь сюда свой firebaseConfig (ты уже дал его — при желании сохрани тут)
const firebaseConfig = {
  apiKey: "AIzaSyC2TcJ0RtOcTh71hbpA1vj_pF4uTfHeL8Y",
  authDomain: "musicwebrtc.firebaseapp.com",
  projectId: "musicwebrtc",
  storageBucket: "musicwebrtc.firebasestorage.app",
  messagingSenderId: "391195074779",
  appId: "1:391195074779:web:715152848059c9a0f2acfe",
  measurementId: "G-R7BWXVFNWK"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
