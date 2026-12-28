// Lets Android browsers show notifications; nothing is cached.
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(c=>c[0]?.focus()))});
