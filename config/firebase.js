
import { initializeApp, getApp, getApps } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_N4RIp0PN0FpfUiJ-64a8ZBk_zzhhL6k",
  authDomain: "stepnova-efffa.firebaseapp.com",
  projectId: "stepnova-efffa",
  storageBucket: "stepnova-efffa.firebasestorage.app",
  messagingSenderId: "484127904855",
  appId: "1:484127904855:web:a04342e89f6c09d702bf12",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db };
