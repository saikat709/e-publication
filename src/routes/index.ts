import { Router } from "express";

const router = Router();

router.get("", (req, res)=>{
    if ( req.isAuthenticated() ){
        return res.render("index");
    }
    res.render("landing");
});

router.get("/home", (req, res)=>{
    res.redirect('/');
});


router.get("/about", (req, res, next)=>{
    res.render("about");
});

// export default router;
module.exports = router;