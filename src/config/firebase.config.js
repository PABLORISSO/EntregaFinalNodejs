import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore/lite";

const firebaseConfig = {
  apiKey: "AIzaSyDfpXMim8nkJz5GOHa3mOpEKt4A2Tkilr8",
  authDomain: "entrega-final-nodejs-304d0.firebaseapp.com",
  projectId: "entrega-final-nodejs-304d0",
  storageBucket: "entrega-final-nodejs-304d0.firebasestorage.app",
  messagingSenderId: "748250250363",
  appId: "1:748250250363:web:82269ac0843dbb32ef76de"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };