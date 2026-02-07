
import firebase from "firebase/app";
import "firebase/auth";

// PRODUCTION FIREBASE CONFIG FOR IQRA DIGITAL AI
const firebaseConfig = {
  apiKey: "AIzaSyBxNzenlkheyHCktvtvuz7LZIKfOPcjycA",
  authDomain: "iqra-digital-ai-7329d.firebaseapp.com",
  projectId: "iqra-digital-ai-7329d",
  storageBucket: "iqra-digital-ai-7329d.firebasestorage.app",
  messagingSenderId: "22682585245",
  appId: "1:22682585245:web:942a0a3e617bd80116ec74"
};

// Initialize App (v8 compat check)
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
export const googleProvider = new firebase.auth.GoogleAuthProvider();
googleProvider.setCustomParameters({ 
  prompt: 'select_account' 
});
