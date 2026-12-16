// ==================== SOCIAL TREE — FIREBASE CONFIGURATION ====================
const firebaseConfig = {
  apiKey: "AIzaSyDJ6K5dM4TAA1z4cTKX63lX65rerWkic8Y",
  authDomain: "socialtree-s.firebaseapp.com",
  projectId: "socialtree-s",
  storageBucket: "socialtree-s.firebasestorage.app",
  messagingSenderId: "74430199608",
  appId: "1:74430199608:web:bdf586a2203ee7f4b233cd",
  measurementId: "G-MHZLZ257L1"
};
// Optional: Paste your Render Express.js backend URL here (e.g. "https://social-tree-api.onrender.com")
const EXPRESS_API_URL = "";

let auth = null;
let db = null;
let isFirebaseReady = false;

try {
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY" && typeof firebase !== "undefined") {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    isFirebaseReady = true;
  }
} catch (err) {
  console.warn("Firebase initialization skipped:", err);
}
