// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB40g6BMYAAWCiN9aOL7eG72UD_5iKZqzM",
  authDomain: "email-pass-integration.firebaseapp.com",
  projectId: "email-pass-integration",
  storageBucket: "email-pass-integration.firebasestorage.app",
  messagingSenderId: "815468071767",
  appId: "1:815468071767:web:ef2a9822533e22d60a0c12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

export default auth ;