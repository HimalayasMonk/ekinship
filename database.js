// database.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
  getFirestore, collection, addDoc, doc, updateDoc, deleteDoc, 
  query, where, orderBy, limit, startAfter, getDocs, onSnapshot, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Web app's Firebase configuration for kinship 
const firebaseConfig = {
   apiKey: "AIzaSyDJA_t6EseHMUuxMQBReV2xBToT6q8qnh8", 
  authDomain: "ekinship-88c52.firebaseapp.com",
  projectId: "ekinship-88c52",
  storageBucket: "ekinship-88c52.firebasestorage.app",
  messagingSenderId: "270818911651",
  appId: "1:270818911651:web:00bec74ae520e3c9062616"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { 
  db, collection, addDoc, doc, updateDoc, deleteDoc, query, where, 
  orderBy, limit, startAfter, getDocs, onSnapshot, serverTimestamp 
};