import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';
import 'firebase/compat/storage';

// This is the configuration for your Firebase project.
// It's crucial that these values are correct for the application to connect to Firebase services.
// Replace the placeholder values with your actual Firebase project credentials.
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_km88LeZtGQtegZx9JKnaPGQLWIfy4Vc",
  authDomain: "trabzonimece61-f8164.firebaseapp.com",
  projectId: "trabzonimece61-f8164",
  storageBucket: "trabzonimece61-f8164.firebasestorage.app",
  messagingSenderId: "1036145338679",
  appId: "1:1036145338679:web:8a8b5342f3d377dc4f92b2",
  measurementId: "G-2RQ4D5TM1B"
};


// A check to see if the developer has replaced the placeholder credentials.
// This helps prevent deployment with non-functional Firebase configuration.
export const isFirebaseConfigPlaceholder = firebaseConfig.apiKey.includes("REPLACE_WITH_YOUR_API_KEY");

// This ensures Firebase is initialized only once, preventing potential issues with hot-reloading
// or multiple initializations. This is a "singleton" pattern.
const app = !firebase.apps.length 
  ? firebase.initializeApp(firebaseConfig) 
  : firebase.app();

// We export the initialized services (Firestore, Auth, Storage) from this central file.
// This way, any part of our app that needs to interact with Firebase can import
// these pre-configured instances, ensuring consistency.
const db = app.firestore();

// Attempt to mitigate connection issues in restrictive environments (e.g., firewalls blocking WebSockets)
// by forcing the SDK to use HTTP long-polling instead. This can resolve the '[code=unavailable]' error.
try {
  db.settings({
    experimentalForceLongPolling: true,
  });
} catch (e) {
  console.error("Could not set Firestore settings. This might happen if Firestore was used before this code ran.", e);
}


const auth = app.auth();
const storage = app.storage();

// Export services and the main firebase object for use in other parts of the app.
export { db, auth, storage, app, firebase };