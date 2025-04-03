import { Router } from "express";
import PushSubscription from "../models/PushSubscription";
import webpush from "web-push";

const router = Router();

router.post("/subscribe", async (req, res) => {
    try {
        const { endpoint, keys } = req.body;
        await PushSubscription.create({
            endpoint,
            auth: keys.auth,
            p256dh: keys.p256dh,
        });
        res.status(201).send("Successful subscription.");
    } catch ( error ){
        res.status(500).send("Error subscribing");
    }
});

router.post("/send", async ( req, res ) => {
    const { title, body } = req.body;
    const subscriptions = await PushSubscription.findAll();
    subscriptions.forEach( ( sub : any ) => {
        webpush.sendNotification(
            {
                endpoint: sub.endpoint,
                keys: { p256dh: sub.p256dh, auth: sub.auth }
            },
            JSON.stringify({title, body })
        ).catch( err => {
            console.log("PUSH: endpoint:", sub.endpoint, "Error:", err );
        });
    });
    res.status(200).send("Send successfully");
});

module.exports = router;