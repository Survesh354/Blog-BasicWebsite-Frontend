import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC-MTHGLvt9CSt0Leskt4NgVSlKCZRAGVI",
  authDomain: "blog-app-eb8a4.firebaseapp.com",
  projectId: "blog-app-eb8a4",
  storageBucket: "blog-app-eb8a4.firebasestorage.app",
  messagingSenderId: "654226946864",
  appId: "1:654226946864:web:f9d58af4cc690d754c26f5",
  measurementId: "G-3RT2SR99TY"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;