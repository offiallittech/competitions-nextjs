// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAqyX-1_8FSryATUu5gfyRA7qcfyDUcMh0",
  authDomain: "slamitt-b0410.firebaseapp.com",
  projectId: "slamitt-b0410",
  storageBucket: "slamitt-b0410.appspot.com",
  messagingSenderId: "628858231383",
  appId: "1:628858231383:web:9589dd124e25421c1de112",
  measurementId: "G-62DZ7R64EV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
