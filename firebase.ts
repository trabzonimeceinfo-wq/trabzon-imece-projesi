import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';
import 'firebase/compat/storage';

// This is the configuration for your Firebase project.
// It's crucial that these values are correct for the application to connect to Firebase services.
// Replace the placeholder values with your actual Firebase project credentials.
const firebaseConfig = {
  apiKey: "AIzaSyCwXkywps89HuCR7zl0A18XLADbrIMwzY8",
  authDomain: "basit-uclu.firebaseapp.com",
  databaseURL: "https://basit-uclu.firebaseio.com",
  projectId: "basit-uclu",
  storageBucket: "basit-uclu.firebasestorage.app",
  messagingSenderId: "292747472039",
  appId: "1:292747472039:web:48073c4d92ad96b8fa3f82"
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