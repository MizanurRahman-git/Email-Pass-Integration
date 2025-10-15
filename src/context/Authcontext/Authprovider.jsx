import React, { useEffect, useState } from 'react';
import { AuthContext } from './Authcontext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import auth from '../../Firebase/firebase.init';

const Authprovider = ({children}) => {

    const [user, setUser] = useState(null)

    const createUser = (email , password) => {
        return createUserWithEmailAndPassword(auth, email , password)
    }

    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    // onAuthStateChanged(auth, (currentUser)=>{
    //     if(currentUser){
    //         console.log("if",currentUser)
    //     }
    //     else{
    //         console.log("else",currentUser)
    //     }
    // })


    useEffect(()=> {
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            console.log(currentUser)
        })

        return () => {
            unsubscribe();
        }
    }, [])



    const authInfo = {
        user,
        createUser,
        signInUser,
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default Authprovider;