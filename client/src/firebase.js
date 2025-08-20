// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase, ref, set } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyARHX88nrigS0C_lIAXZMFsopN5fWO1Itk",
  authDomain: "mobile-nurse-9516e.firebaseapp.com",
  projectId: "mobile-nurse-9516e",
  storageBucket: "mobile-nurse-9516e.firebasestorage.app",
  messagingSenderId: "449994554137",
  appId: "1:449994554137:web:4727dc289203e633982388",
  measurementId: "G-QPWRDH6S09",
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// src/firebase.js



export { database, ref, set };

