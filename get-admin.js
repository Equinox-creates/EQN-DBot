import admin from "firebase-admin";
import fs from "fs";

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(fs.readFileSync("firebase-service-account.json", "utf8"));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

async function run() {
  const snapshot = await db.collection("bots").get();
  if (!snapshot.empty) {
    console.log(JSON.stringify(snapshot.docs[0].data(), null, 2));
  } else {
    console.log("No bots");
  }
}
run();
