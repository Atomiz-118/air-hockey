// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZZVHO9yTeWiUzhO6JEx2kS-NU91SaIZM",
  authDomain: "neon-air-hockey-edb39.firebaseapp.com",
  projectId: "neon-air-hockey-edb39",
  storageBucket: "neon-air-hockey-edb39.firebasestorage.app",
  databaseURL: "https://neon-air-hockey-edb39-default-rtdb.europe-west1.firebasedatabase.app/",
  messagingSenderId: "804736700898",
  appId: "1:804736700898:web:87066bf8ecc1b6423e29bb",
  measurementId: "G-QJK7ZMFXRB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);