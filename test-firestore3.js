import { initializeApp } from "firebase/app";
import { initializeFirestore, doc, getDoc, collection, getDocs } from "firebase/firestore";

const firebaseConfig = {
  projectId: "arcane-relic-3zp7b",
  appId: "1:1092804003813:web:6dca1c1915c3a42395d10c",
  apiKey: "AIzaSyAaOULiVmCG-EBQNLbyoKujfb4YO3bcWho",
  authDomain: "arcane-relic-3zp7b.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-ab9ce3ca-3c97-4423-b627-70368837e696",
  storageBucket: "arcane-relic-3zp7b.firebasestorage.app",
  messagingSenderId: "1092804003813",
};
const firebaseApp = initializeApp(firebaseConfig);
const db = initializeFirestore(firebaseApp, { experimentalForceLongPolling: true }, firebaseConfig.firestoreDatabaseId);

async function test() {
  console.log("Testing Firestore connection with long polling...");
  try {
    const botsColRef = collection(db, "bots");
    const snapshot = await getDocs(botsColRef);
    console.log("Firestore bots Col connection successful!", snapshot.docs.length);
    process.exit(0);
  } catch (err) {
    console.error("Firestore connection failed:", err);
    process.exit(1);
  }
}
test();
