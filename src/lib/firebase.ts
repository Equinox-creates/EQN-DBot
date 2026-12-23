import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "arcane-relic-3zp7b",
  appId: "1:1092804003813:web:6dca1c1915c3a42395d10c",
  apiKey: "AIzaSyAaOULiVmCG-EBQNLbyoKujfb4YO3bcWho",
  authDomain: "arcane-relic-3zp7b.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-ab9ce3ca-3c97-4423-b627-70368837e696",
  storageBucket: "arcane-relic-3zp7b.firebasestorage.app",
  messagingSenderId: "1092804003813"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom databaseId and long polling
export const db = initializeFirestore(app, { experimentalForceLongPolling: true }, firebaseConfig.firestoreDatabaseId);

// Initialize Auth
export const auth = getAuth(app);
