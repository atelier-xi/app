/* Atelier XI: phone notifications.
   Shows the academy's reminders when the app is closed. Tapping one opens the app.
   This file must sit next to index.html on the website. It stores nothing and doesn't change how the app loads. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyDXoKEO3oZP3MWHxbE05MsnfhcmyC7jM1A',authDomain:'atelier-xi.firebaseapp.com',projectId:'atelier-xi',storageBucket:'atelier-xi.firebasestorage.app',messagingSenderId:'199587759053',appId:'1:199587759053:web:51bc2e0c7c7923fbf0fa84'});
firebase.messaging();
