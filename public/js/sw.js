self.addEventListener("push", (event)=>{
    const data = event.data.json(); // { title: "", body: " " }
    self.registration.showNotification(data.title, {
        body: data.body,
        icon: '/icon.png',
    });
});