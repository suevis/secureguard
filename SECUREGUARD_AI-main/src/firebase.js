// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDFmDdHO--92L81-ASLlYtL6TpShPzg88",
  authDomain: "guard-e46b3.firebaseapp.com",
  projectId: "guard-e46b3",
  storageBucket: "guard-e46b3.firebasestorage.app",
  messagingSenderId: "423700815242",
  appId: "1:423700815242:web:5665885ba617260e3d3c73",
  measurementId: "G-YDJ40L2HMN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);