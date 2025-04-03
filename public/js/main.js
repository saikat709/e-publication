async function subscribeUser() {
    
    if ( !("serviceWorker" in navigator) ){
        console.error("Service worker not supported");
        return;
    }

    if ( !("PushManager" in window )){
        console.error("PushManager not supported.");
        return;
    }

    try {
        const registration = await navigator.serviceWorker.register("/js/sw.js");
        console.log("Service woker registered: ", registration);

        const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: "My_public service key",
        });
        console.log("Push subscriptipon:", subscription);

        await fetch("/push/subscribe", {
            method: "post",
            headers: {
                "Content-Type": "application/json", 
            },
            body: JSON.stringify(subscription),
        });

        console.log("Successfully subscribed.");

    } catch(error){
        console.error("Error subscribing: ", error);
    }

}

window.addEventListener("load", () => {
    subscribeUser();
});