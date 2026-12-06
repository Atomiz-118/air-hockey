
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getDatabase,
  ref,
  set,
  get,
  update,
  remove,
  onValue,
  runTransaction,
  onDisconnect,
  push,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZZVHO9yTeWiUzhO6JEx2kS-NU91SaIZM",
  authDomain: "neon-air-hockey-edb39.firebaseapp.com",
  projectId: "neon-air-hockey-edb39",
  storageBucket: "neon-air-hockey-edb39.firebasestorage.app",
  databaseURL: "https://neon-air-hockey-edb39-default-rtdb.europe-west1.firebasedatabase.app",
  messagingSenderId: "804736700898",
  appId: "1:804736700898:web:87066bf8ecc1b6423e29bb",
  measurementId: "G-QJK7ZMFXRB"
};

export const configured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.databaseURL &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);

// Firebase services
export {
  ref,
  set,
  get,
  update,
  remove,
  onValue,
  runTransaction,
  onDisconnect,
  push,
  serverTimestamp,
  signInAnonymously,
  onAuthStateChanged
};

// Sign in anonymously


// Authentication helper
export async function authenticate() {
  try {
    const result = await signInAnonymously(auth);
    console.log("Authenticated:", result.user.uid);
    return result.user;
  } catch (error) {
    console.error("Authentication error:", error);
    throw error;
  }
}