import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCxoQIr1ZwiAnmWxaFousxLvaAFrh1NEfw",
  authDomain: "studynote-9b1ca.firebaseapp.com",
  projectId: "studynote-9b1ca",
  storageBucket: "studynote-9b1ca.firebasestorage.app",
  messagingSenderId: "234804101689",
  appId: "1:234804101689:web:dfbf7fd2a33d0ba28783e8",
  measurementId: "G-WX2L508FRC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
