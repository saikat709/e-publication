async function subscribeUser() {
    const WEBPUSH_PUBLIC_KEY = "BMjqrL3Pf01xXjhTCs5X7KY_XGMXl24bK7A1U-lJjL33EerYbIxH0gZjNA_I0sbl4TVOrt01sRzG2X6Lyd_qtsk";
    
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
            applicationServerKey: WEBPUSH_PUBLIC_KEY,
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
    // subscribeUser();
});