import { Router } from "express";

const router = Router();

router.get('', (req, res, next)=>{
    const message = req.flash("message");
    res.render("dashboard", {
        success_messages: message,
    });
});

module.exports = router;