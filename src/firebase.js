// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCuDEuidmxYkzXJf-5RScrdfppCpFsJmtE",
  authDomain: "scalecraft-ef762.firebaseapp.com",
  projectId: "scalecraft-ef762",
  storageBucket: "scalecraft-ef762.firebasestorage.app",
  messagingSenderId: "598613555251",
  appId: "1:598613555251:web:11a7de8ec7c3eddbe1cb46",
  measurementId: "G-LD1PBR9KBR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
