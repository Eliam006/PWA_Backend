import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getMessaging, getToken, onMessage, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbBiQ8oYUl0WI3ZuJJ7RwFH_JMosIpDLA",
  authDomain: "pwa-10d-eliam.firebaseapp.com",
  projectId: "pwa-10d-eliam",
  storageBucket: "pwa-10d-eliam.firebasestorage.app",
  messagingSenderId: "96029038646",
  appId: "1:96029038646:web:177a1b7e83c960418f6097"
};

const app = initializeApp(firebaseConfig);

const $ = (sel) => document.querySelector(sel);
const log = (m) => ($("#log").textContent += (($("#log").textContent === "—" ? "" : "\n") + m));

$("#perm").textContent = Notification.permission;

// Registrar SW (con ruta relativa)
let swReg;
if ("serviceWorker" in navigator) {
  swReg = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
  console.log("SW REAL:", swReg);
  console.log("SCOPE:", swReg.scope);
}

// Compatibilidad
const supported = await isSupported();
let messaging = null;

if (supported) {
  messaging = getMessaging(app);
} else {
  log("Este navegador NO soporta FCM en Web.");
}

// Tu VAPID KEY
const VAPID_KEY = "BFQiKqOPeIb9Bdbb2ymnrF3Ilq573Q2KDa_cri6dknV1k9carVPgV8tFs_9cY7Gq4kjIE9-BkBeBczgk9oaAxuQ";

// Solicitar permiso + token
async function requestPermissionAndGetToken() {
  try {
    const permission = await Notification.requestPermission();
    $("#perm").textContent = permission;

    if (permission !== "granted") {
      log("Permiso denegado por el usuario.");
      return;
    }

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: swReg,
    });

    if (token) {
      $("#token").textContent = token;
      log("Token obtenido correctamente.");
    } else {
      log("No se pudo obtener token.");
    }
  } catch (err) {
    console.error(err);
    log("Error al obtener token: " + err.message);
  }
}

// Mensajes foreground
if (messaging) {
  onMessage(messaging, (payload) => {
    log("Primer plano:\n" + JSON.stringify(payload, null, 2));
  });
}

$("#btn-permission").addEventListener("click", requestPermissionAndGetToken);
