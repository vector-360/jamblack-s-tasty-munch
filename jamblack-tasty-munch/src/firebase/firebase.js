import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBdgBrJX_i8KWVl9TF3X6bE0QE5-a4eDCI",
  authDomain: "jamblack-tasty-munch.firebaseapp.com",
  projectId: "jamblack-tasty-munch",
  storageBucket: "jamblack-tasty-munch.firebasestorage.app",
  messagingSenderId: "790466856326",
  appId: "1:790466856326:web:7772ce97e5ce5472cb5807"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);