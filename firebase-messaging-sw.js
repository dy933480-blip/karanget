// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyBspjmgXHREXHciKYyunLwPdBnuQhepj1U",
    authDomain: "altibex-19bc2.firebaseapp.com",
    databaseURL: "https://altibex-19bc2-default-rtdb.firebaseio.com/",
    projectId: "altibex-19bc2",
    messagingSenderId: "677671233398",
    appId: "1:677671233398:web:8b38860b819864d2123c57"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
    console.log('[sw] Background message received:', payload);
    
    const title = payload.notification?.title || 'MT5 Bot Update';
    const options = {
        body: payload.notification?.body || 'A trading level has been updated',
        icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%2300b894"/%3E%3Ctext x="50" y="67" font-size="50" text-anchor="middle" fill="white"%3E🔔%3C/text%3E%3C/svg%3E',
        badge: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%2300b894"/%3E%3C/svg%3E',
        vibrate: [200, 100, 200],
        requireInteraction: true,
        silent: false,
        sound: 'default'
    };
    
    // Show notification
    self.registration.showNotification(title, options);
    
    // Also log to console for debugging
    console.log('[sw] Notification shown:', title);
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
    console.log('[sw] Notification clicked');
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true })
            .then(windowClients => {
                // Open or focus the app
                for (let client of windowClients) {
                    if (client.url === '/' && 'focus' in client) {
                        return client.focus();
                    }
                }
                if (clients.openWindow) {
                    return clients.openWindow('/');
                }
            })
    );
});

// Lifecycle logs for debugging
self.addEventListener('install', (event) => {
    console.log('[sw] Installing service worker...');
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    console.log('[sw] Activating service worker...');
    event.waitUntil(clients.claim());
});