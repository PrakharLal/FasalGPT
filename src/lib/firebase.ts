
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "fasalgpt",
  "appId": "1:135187449446:web:1b4fb7a0a8e278c0d0cfa7",
  "storageBucket": "fasalgpt.firebasestorage.app",
  "apiKey": "AIzaSyD879gnGikRQNju0BBrQRE3-m___K7AcsE",
  "authDomain": "fasalgpt.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "135187449446"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
