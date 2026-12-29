import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWsZmnycT6wcbMuWeZrBf49tCbFkx-t-8",
  authDomain: "fir-reservation-44a78.firebaseapp.com",
  projectId: "fir-reservation-44a78",
  storageBucket: "fir-reservation-44a78.firebasestorage.app",
  messagingSenderId: "432639553917",
  appId: "1:432639553917:web:caa5454fbe5967132b9c14",
  measurementId: "G-RVV93CDD46"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);