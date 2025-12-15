import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut } from "firebase/auth";
import {
     addDoc,
     collection ,
     getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBXSiVNS8i-5UcKXrhEX9BxM99X67zAycw",
  authDomain: "netflix-clone-4dba6.firebaseapp.com",
  projectId: "netflix-clone-4dba6",
  storageBucket: "netflix-clone-4dba6.firebasestorage.app",
  messagingSenderId: "329055742388",
  appId: "1:329055742388:web:a9bc9c126b30d36e4c2ae1",
  measurementId: "G-40HTTVDYKF"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app); /* for authentication write by yourself not copy from firebase*/
const db = getFirestore(app); /* for firestore database write by yourself not copy from firebase*/

const signup = async (name, email ,password ) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email,
             password );
        const user = res.user;  
        await addDoc(collection(db, "user"),{
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
        } catch (error) {
            console.log(error);
            toast.error(error.code.split('/')[1].split('-').join("")); /* show error message using toastify,split is for change noti number to message */
    }

}
const login = async (email,password) => {
    try {
        signInWithEmailAndPassword(auth,email, password);
    } catch (error){
        console.log(error);
        toast.error(error.code); 
    }
}

const logout = () => {
    signOut(auth);

}

export {auth, db, login, signup, logout}; /* exporting all methods and variables */
