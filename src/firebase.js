// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2md1GMm7wQpeSMz9qwOh6fp-jwekzQps",
  authDomain: "tasky-app-19dbf.firebaseapp.com",
  projectId: "tasky-app-19dbf",
  storageBucket: "tasky-app-19dbf.firebasestorage.app",
  messagingSenderId: "508915965918",
  appId: "1:508915965918:web:bd00c98996b97c80da474f",
  measurementId: "G-3R3ZDR94E3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app); 
export const db = getFirestore(app);