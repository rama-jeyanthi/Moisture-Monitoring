import firebase from 'firebase/compat/app';
import 'firebase/compat/database';
const firebaseConfig = {
  apiKey: "AIzaSyAhEY9TEatCLOsZx0QsohMrKeYiv_NhOmU",
  authDomain: "kappalurmillsmonitoring.firebaseapp.com",
  databaseURL: "https://kappalurmillsmonitoring-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kappalurmillsmonitoring",
  storageBucket: "kappalurmillsmonitoring.appspot.com",
  messagingSenderId: "772561900582",
  appId: "1:772561900582:web:b1bdde0f16cc89b0ef42e7"
};

firebase.initializeApp(firebaseConfig);
export const db = firebase.database(); // Ensure db is exported correctly
