/* -----------------------------------------------------------------------------
   TOPIC: The "Correct" Way to Use Firebase in React (Context API)
   SOURCE: Piyush Garg (Firebase Series)
   
   DESCRIPTION: 
   Instead of initializing Firebase and writing logic (like signup, login, 
   adding data) inside individual components, we create a Centralized 
   "Firebase Context". 
   
   WHY DO THIS?
   1. Centralized Logic: All Firebase code lives in one file.
   2. Clean Components: Your UI components don't need to import Firebase SDKs.
   3. Custom Hooks: We can create a `useFirebase()` hook to access any 
      Firebase function instantly from anywhere in the app.
   -----------------------------------------------------------------------------
*/

// ==========================================
// 1. CREATING THE FIREBASE CONTEXT (context/Firebase.jsx)
// ==========================================

import React, { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import { 
    getAuth, 
    createUserWithEmailAndPassword 
} from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database"; // Realtime DB example

// 1. Firebase Config Details
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    // ... other config details
};

// 2. Initialize Firebase App, Auth, and Database instances here
const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

// 3. Create the Context
const FirebaseContext = createContext(null);

// 4. Create a Custom Hook for easy access
// This prevents us from having to import useContext and FirebaseContext in every file
export const useFirebase = () => {
    return useContext(FirebaseContext);
};

// 5. Create the Provider Component
// This component will wrap our entire application
export const FirebaseProvider = ({ children }) => {

    // ==========================================
    // UTILITY FUNCTIONS (Centralized Logic)
    // ==========================================
    
    // Function 1: Sign Up User
    const signupUserWithEmailAndPassword = (email, password) => {
        // Returns the Promise so the UI component can handle success/error (.then/.catch)
        return createUserWithEmailAndPassword(firebaseAuth, email, password);
    };

    // Function 2: Add Data to Database
    const putData = (key, data) => {
        return set(ref(database, key), data);
    };

    // Pass everything we want to share globally into the 'value' prop
    return (
        <FirebaseContext.Provider 
            value={{
                signupUserWithEmailAndPassword,
                putData,
                // You can add loginUser, logoutUser, etc. here later
            }}
        >
            {children}
        </FirebaseContext.Provider>
    );
};


// ==========================================
// 2. WRAPPING THE APP WITH PROVIDER (main.jsx / index.js)
// ==========================================

/* We must wrap our application in the FirebaseProvider so that every 
   component inside it can access the Firebase functions.
*/

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { FirebaseProvider } from "./context/Firebase"; // Import Provider

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        {/* Wrap App inside the Provider */}
        <FirebaseProvider>
            <App />
        </FirebaseProvider>
    </React.StrictMode>
);


// ==========================================
// 3. USING THE CONTEXT IN A COMPONENT (Signup.jsx)
// ==========================================

/*
   Now look how clean our UI component becomes! 
   No Firebase SDK imports. Just our custom `useFirebase` hook.
*/

import React, { useState } from "react";
import { useFirebase } from "../context/Firebase"; // Import custom hook

const SignupPage = () => {
    // Access the utility functions from our centralized Context
    const firebase = useFirebase(); 
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = () => {
        // Call the centralized function
        // Note: Because it returns a Promise, we can chain .then() and .catch() here
        firebase.signupUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                console.log("Success!", userCredential);
                alert("User Created!");
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };

    const handleAddData = () => {
        // Testing the Realtime Database function we centralized
        firebase.putData("test/user", { name: "Yugank", age: 20 })
            .then(() => alert("Data inserted!"));
    };

    return (
        <div>
            <h1>Sign Up</h1>
            
            <input 
                type="email" 
                placeholder="Email" 
                onChange={(e) => setEmail(e.target.value)} 
                value={email}
            />
            
            <input 
                type="password" 
                placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)} 
                value={password}
            />
            
            <button onClick={handleSignup}>Sign Up</button>
            <button onClick={handleAddData}>Test Add Data</button>
        </div>
    );
};

export default SignupPage;