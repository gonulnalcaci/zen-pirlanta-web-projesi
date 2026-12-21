import type { Personal } from "~/types";
export default defineNuxtPlugin(async () => {
  const cfg = useRuntimeConfig().public,
    auth = useAuth(),
    toast = useToast();
  let login: (
    mode: string,
    email: string,
    password: string,
    name: string,
  ) => Promise<void>;
  let logout: () => Promise<void>;
  let load: (id: string) => Promise<Personal>,
    save: (id: string, d: Personal) => Promise<void>;
  const local = (id: string): Personal =>
    JSON.parse(localStorage.getItem("zen:" + id) || "null") || emptyData();
  async function switchUser(id: string, name = "", email = "") {
    const data = id ? await load(id) : local("");
    if (id) {
      if (!data.users.email) data.users = { name, email };
      if (!auth.uid) {
        data.carts.push(...auth.data.carts);
        data.favorites = [
          ...new Set([...data.favorites, ...auth.data.favorites]),
        ];
        localStorage.removeItem("zen:");
      }
    }
    auth.ready = false;
    auth.uid = id;
    auth.data = data;
    auth.ready = true;
    if (id) await save(id, data);
  }
  if (cfg.firebaseKey) {
    const { initializeApp } = await import("firebase/app"),
      a = await import("firebase/auth"),
      s = await import("firebase/firestore");
    const app = initializeApp({
        apiKey: cfg.firebaseKey,
        projectId: cfg.firebaseProject,
        authDomain: cfg.firebaseDomain,
      }),
      client = a.getAuth(app),
      db = s.getFirestore(app);
    if (
      String(cfg.firebaseEmulator) === "1" ||
      cfg.firebaseProject.startsWith("demo-")
    ) {
      a.connectAuthEmulator(client, "http://127.0.0.1:9099", {
        disableWarnings: true,
      });
      s.connectFirestoreEmulator(db, "127.0.0.1", 8088);
    }
    const keys = Object.keys(emptyData()) as (keyof Personal)[];
    load = async (id) => {
      const data = emptyData();
      await Promise.all(
        keys.map(async (k) => {
          const snap = await s.getDoc(s.doc(db, k, id));
          if (snap.exists()) Object.assign(data, { [k]: snap.data().value });
        }),
      );
      return data;
    };
    save = async (id, d) => {
      const batch = s.writeBatch(db);
      for (const k of keys)
        batch.set(s.doc(db, k, id), {
          value: JSON.parse(JSON.stringify(d[k])),
        });
      await batch.commit();
    };
    await client.authStateReady();
    const user = client.currentUser;
    await switchUser(
      user?.uid || "",
      user?.displayName || "",
      user?.email || "",
    );
    login = async (mode, email, password, name) => {
      if (mode === "reset") return a.sendPasswordResetEmail(client, email);
      const r = await (
        mode === "register"
          ? a.createUserWithEmailAndPassword
          : a.signInWithEmailAndPassword
      )(client, email, password);
      await switchUser(r.user.uid, name, email);
    };
    logout = async () => {
      await a.signOut(client);
      await switchUser("");
    };
  } else {
    save = async (id, d) =>
      localStorage.setItem("zen:" + id, JSON.stringify(d));
    load = async (id) => local(id);
    const sample = "demo@example.test";
    if (!localStorage.getItem("zen:" + sample)) {
      const d = emptyData();
      d.users = { name: "Demo Kullanıcı", email: sample };
      d.orders.push({
        id: "Z1001",
        date: "10.12.2026",
        address: {
          name: "Demo",
          street: "Örnek Sokak 1",
          city: "İzmir",
          phone: "05000000000",
        },
        shipping: "Standart",
        items: [{ id: 1, qty: 1, size: "12" }],
        total: 8900,
      });
      await save(sample, d);
    }
    await switchUser(sessionStorage.getItem("zenUser") || "");
    login = async (mode, email, password, name) => {
      if (mode === "reset")
        throw Error(
          "Yerel modda e-posta gönderilemez. Demo hesabıyla giriş yapabilirsiniz.",
        );
      const key = "pass:" + email;
      const digest = Array.from(
        new Uint8Array(
          await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(email + password),
          ),
        ),
      ).join("-");
      if (mode === "register") {
        if (local(email).users.email) throw Error("Bu e-posta kullanımda");
        localStorage.setItem(key, digest);
      } else if (
        email === sample
          ? password !== "Demo1234"
          : localStorage.getItem(key) !== digest
      )
        throw Error("E-posta veya şifre hatalı");
      await switchUser(email, name, email);
      sessionStorage.setItem("zenUser", email);
    };
    logout = async () => {
      sessionStorage.removeItem("zenUser");
      await switchUser("");
    };
  }
  watch(
    () => auth.data,
    (d) => {
      if (!auth.ready) return;
      (auth.uid
        ? save(auth.uid, d)
        : Promise.resolve(localStorage.setItem("zen:", JSON.stringify(d)))
      ).catch(() => toast("Veriler kaydedilemedi"));
    },
    { deep: true, flush: "sync" },
  );
  return { provide: { login, logout } };
});
