importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyBdhSMui3y6AxHqQ045ZVxW0M4XgIezGPc",
    authDomain: "quickshopy-a347b.firebaseapp.com",
    projectId: "quickshopy-a347b",
    storageBucket: "quickshopy-a347b.firebasestorage.app",
    messagingSenderId: "17078083013",
    appId: "1:17078083013:web:ceb57f87292ad44acc3fac",
    measurementId: "G-2V95N8PM6R"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function (payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body ? payload.data.body : '',
        icon: payload.data.icon ? payload.data.icon : ''
    });
});