import { initializeApp, deleteApp } from "firebase/app";
import {
  connectAuthEmulator,
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import {
  connectFirestoreEmulator,
  getFirestore,
  doc,
  getDoc,
  setDoc,
  terminate,
} from "firebase/firestore";
import assert from "node:assert/strict";
const projectId = "demo-zen-local";
const app = initializeApp({
  projectId,
  apiKey: "demo-only",
  authDomain: projectId + ".firebaseapp.com",
});
const auth = getAuth(app),
  db = getFirestore(app);
connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
connectFirestoreEmulator(db, "127.0.0.1", 8088);
const pass = "Demo1234";
async function enter(email) {
  try {
    return (await signInWithEmailAndPassword(auth, email, pass)).user.uid;
  } catch (error) {
    if (
      ![
        "auth/invalid-credential",
        "auth/user-not-found",
        "auth/invalid-login-credentials",
      ].includes(error.code)
    )
      throw error;
    return (await createUserWithEmailAndPassword(auth, email, pass)).user.uid;
  }
}
const address = {
  name: "Demo Kullanıcı",
  street: "Örnek Sokak 12",
  city: "İzmir",
  phone: "05000000000",
};
const email = "demo@example.test";
const data = {
  users: { name: address.name, email },
  addresses: [address],
  carts: [],
  favorites: [168],
  reviews: [{ id: 168, body: "Örnek değerlendirme", rating: 5 }],
  orders: [
    {
      id: "Z1001",
      date: "10.12.2026",
      address,
      shipping: "Standart",
      items: [{ id: 1, qty: 1, size: "12" }],
      total: 8900,
    },
  ],
};
const denied = (e) => e.code === "permission-denied";
try {
  const uid = await enter(email);
  for (const [k, value] of Object.entries(data)) {
    const ref = doc(db, k, uid);
    await setDoc(ref, { value });
    assert.deepEqual((await getDoc(ref)).data().value, value);
  }
  await signOut(auth);
  await assert.rejects(getDoc(doc(db, "orders", uid)), denied);
  const other = await enter("ikinci@example.test");
  assert.notEqual(uid, other);
  for (const k of Object.keys(data)) {
    const ref = doc(db, k, uid);
    await assert.rejects(getDoc(ref), denied);
    await assert.rejects(setDoc(ref, { value: [] }), denied);
  }
  await signOut(auth);
  assert.equal(await enter(email), uid);
  await sendPasswordResetEmail(auth, email);
  console.log(
    "OK: oturum, örnek sipariş, altı koleksiyon, anonim erişim ve hesaplar arası okuma/yazma engeli, deneme e-postası.",
  );
} finally {
  await terminate(db);
  await deleteApp(app);
}
