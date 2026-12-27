import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  
 
        apiKey: "AIzaSyAr9Ezi6_dMutiSmiu2pFuc0Dn2EoWnYiQ",
        authDomain: "fourthwallarchitect.firebaseapp.com",
        projectId: "fourthwallarchitect",
        storageBucket: "fourthwallarchitect.firebasestorage.app",
        messagingSenderId: "323022484399",
        appId: "1:323022484399:web:6f4a389ed077db3149355a"
    
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };


