// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ,
  authDomain: "genwebai-f59c2.firebaseapp.com",
  projectId: "genwebai-f59c2",
  storageBucket: "genwebai-f59c2.firebasestorage.app",
  messagingSenderId: "807325025404",
  appId: "1:807325025404:web:a8b7fad352c63e7d8d75f9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);    
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth, provider}

