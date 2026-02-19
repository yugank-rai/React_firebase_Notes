/* -----------------------------------------------------------------------------
   TOPIC: Firebase Authentication - Sign Up (Email & Password)
   SOURCE: Piyush Garg (Firebase Series)
   
   DESCRIPTION: 
   This file explains how to register users in your app using Firebase Authentication.
   We will build a simple "Sign Up" page where users enter their email and password,
   and we create an account for them in the Firebase backend.

   PREREQUISITES (Firebase Console Setup):
   1. Go to Firebase Console -> Your Project -> Build -> Authentication.
   2. Click "Get Started".
   3. Go to "Sign-in method" tab.
   4. Select "Email/Password".
   5. Toggle "Enable" to ON and click "Save".
   -----------------------------------------------------------------------------
*/

// ==========================================
// 1. SETUP AUTH INSTANCE (firebase.js)
// ==========================================

/* Just like we exported 'firestore' for the database, we need to export 
   'auth' for authentication.
*/

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // 1. Import getAuth

const firebaseConfig = {
  // ... your config keys
};

const app = initializeApp(firebaseConfig);

// 2. Initialize and Export Authentication instance
export const auth = getAuth(app); 
export default app;


// ==========================================
// 2. CREATING THE SIGNUP PAGE (Signup.jsx)
// ==========================================

import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from "./firebase"; // Import the app instance we created

// Initialize auth instance (Best practice: do this in firebase.js and import it, but shown here for clarity)
const auth = getAuth(app);

const SignupPage = () => {
    // State to hold user input
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // ==========================================
    // 3. THE SIGNUP FUNCTION
    // ==========================================
    const createUser = () => {
        /* FUNCTION: createUserWithEmailAndPassword(auth, email, password)
           - This is a built-in Firebase function.
           - It automatically checks if the email is valid and if the password is strong enough.
           - It returns a Promise.
        */
        
        createUserWithEmailAndPassword(auth, email, password)
            .then((value) => {
                // Success: User is created
                console.log("Success! User Created:", value);
                alert("Account created successfully!");
            })
            .catch((error) => {
                // Error: Email already exists, Password too weak, etc.
                console.error("Error creating user:", error);
                alert(error.message);
            });
    };

    return (
        <div className="signup-container">
            <h1>Sign Up Page</h1>

            {/* Email Input */}
            <label>Email</label>
            <input 
                type="email" 
                required 
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
            />

            {/* Password Input */}
            <label>Password</label>
            <input 
                type="password" 
                required 
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
            />

            {/* Sign Up Button */}
            <button onClick={createUser}>Sign Up</button>
        </div>
    );
};

export default SignupPage;


// ==========================================
// 4. VERIFYING THE USER
// ==========================================

/*
   Once you successfully run the code above:
   1. Open your browser console -> You should see the User Object printed.
   2. Go to Firebase Console -> Authentication -> "Users" tab.
   3. You will see the new email listed there with a unique "User UID".
*/


// ==========================================
// 5. SUMMARY OF KEY FUNCTIONS
// ==========================================

/*
   1. getAuth(app): 
      - Connects to the Authentication service of your specific Firebase app.

   2. createUserWithEmailAndPassword(auth, email, password):
      - Asynchronous function (returns a Promise).
      - Creates a new user in Firebase.
      - Automatically logs the user in immediately after creation.
      - Throws error if email is duplicate or badly formatted.
*/