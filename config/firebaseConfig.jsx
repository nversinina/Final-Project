// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getAnalytics, isSupported } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";



// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyANyYk3qLbPyILK6NbjCP-WzxWZEftf7vs",
  authDomain: "projects-2025-5b092.firebaseapp.com",
  projectId: "projects-2025-5b092",
  storageBucket: "projects-2025-5b092.firebasestorage.app",
  messagingSenderId: "310566706510",
  appId: "1:310566706510:web:fbfb9a14b681bd67ed921f",
  measurementId: "G-84EXJZLZWY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = Platform.OS == 'web' ? getAuth(app) : initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
})

export const db = getFirestore(app)

// const analytics = getAnalytics(app);


// remember to import { isSupported } from "firebase/analytics";

isSupported().then((supported) => {
  if (supported) {
    const analytics = getAnalytics(app);
    // You can now log events safely
  }
});