import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBW8Q_Hn2lMr-Iyl5gStfrRriEb_Kpp3GE",
  authDomain: "netflix-clone-d3be1.firebaseapp.com",
  projectId: "netflix-clone-d3be1",
  storageBucket: "netflix-clone-d3be1.firebasestorage.app",
  messagingSenderId: "933545292454",
  appId: "1:933545292454:web:96e80abfd47160a87e7a67",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

const login = async (email, password) => {
  try {
 const userCredential= await  signInWithEmailAndPassword(auth, email, password);
 console.log("Login Success:", userCredential.user);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
};

const logout=()=>{
    signOut(auth);
}

export {auth, db, login, signup, logout };