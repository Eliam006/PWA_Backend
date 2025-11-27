importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAbBiQ8oYUl0WI3ZuJJ7RwFH_JMosIpDLA",
  authDomain: "pwa-10d-eliam.firebaseapp.com",
  projectId: "pwa-10d-eliam",
  storageBucket: "pwa-10d-eliam.firebasestorage.app",
  messagingSenderId: "96029038646",
  appId: "1:96029038646:web:177a1b7e83c960418f6097"
});

const messaging = firebase.messaging();

// Mensajes en background
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Notificación";
  const options = {
    body: payload.notification?.body || "",
    icon: "./icon-192.png"
  };
  self.registration.showNotification(title, options);
});

// Click en la notificación
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});
