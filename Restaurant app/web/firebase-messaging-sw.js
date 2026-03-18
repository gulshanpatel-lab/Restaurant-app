importScripts("https://www.gstatic.com/firebasejs/7.20.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/7.20.0/firebase-messaging.js");

firebase.initializeApp({
  apiKey: "AIzaSyByBumTyHhDEfPUdDKAabwIE7ssKXufcAw",
  authDomain: "http://food-geniy.firebaseapp.com",
  projectId: "food-geniy",
  storageBucket: "food-geniy.firebasestorage.app",
  messagingSenderId: "234586063745",
  appId: "1:234586063745:android:4185b343b94f93f0589e80",
  databaseURL: "...",
});

const messaging = firebase.messaging();

// Optional:
messaging.onBackgroundMessage((message) => {
  console.log("onBackgroundMessage", message);
});