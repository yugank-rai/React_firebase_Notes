/* -----------------------------------------------------------------------------
   TOPIC: Firebase Authentication - Sign In (Login)
   SOURCE: Piyush Garg (Firebase Series)
   
   DESCRIPTION: 
   This file explains how to authenticate (log in) an existing user.
   In the previous step, we created a user using `createUserWithEmailAndPassword`.
   Now, we will verify those credentials using `signInWithEmailAndPassword`.
   -----------------------------------------------------------------------------
*/

// ==========================================
// 1. IMPORTING REQUIRED FIREBASE METHODS
// ==========================================

import React, { useState } from "react";
// Import the 'signIn' function instead of the 'create' function
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "./firebase"; // Import your initialized Firebase app

// Initialize the auth instance
const auth = getAuth(app);


// ==========================================
// 2. CREATING THE SIGN-IN PAGE (Signin.jsx)
// ==========================================

const SigninPage = () => {
    // State to store the user's input
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // ==========================================
    // 3. THE LOGIN FUNCTION
    // ==========================================
    const loginUser = () => {
        /* FUNCTION: signInWithEmailAndPassword(auth, email, password)
           - This built-in function checks the entered email and password against Firebase.
           - If credentials match: It logs the user in and returns a Promise with user data.
           - If credentials fail (wrong password, user doesn't exist): It throws an error.
        */
        
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Success: Credentials matched!
                console.log("Success! User Logged In:", userCredential.user);
                alert("Login Successful!");
                
                // Usually, you would redirect the user to a dashboard here
                // e.g., using React Router: navigate("/dashboard")
            })
            .catch((error) => {
                // Error: Invalid credentials
                console.error("Login Error:", error.code, error.message);
                alert("Invalid email or password. Please try again.");
            });
    };

    return (
        <div className="signin-container">
            <h1>Sign In Page</h1>

            {/* Email Input */}
            <label>Enter your email</label>
            <input 
                type="email" 
                required 
                placeholder="Enter email here"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
            />

            {/* Password Input */}
            <label>Enter your password</label>
            <input 
                type="password" 
                required 
                placeholder="Enter password here"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
            />

            {/* Sign In Button */}
            <button onClick={loginUser}>Sign In</button>
        </div>
    );
};

export default SigninPage;


// ==========================================
// 4. SUMMARY: SIGN-UP vs SIGN-IN
// ==========================================

/*
   - Registration (Signup.jsx) uses:
     createUserWithEmailAndPassword() -> Creates a brand new record in the database.
     
   - Login (Signin.jsx) uses:
     signInWithEmailAndPassword() -> Verifies existing records in the database.
     
   Firebase automatically handles hashing the passwords and keeping the user session active!
*/