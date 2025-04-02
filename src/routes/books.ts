import { Request, Response, Router } from "express";

const router = Router();

router.get("", (req: Request, res: Response)=>{
    res.render("./books/books", {
        books: [ ],
    });
});

router.get("/:id", (req: Request, res: Response)=>{
    console.log(req.params);
    res.render("./books/bookDetails", {
        book: {
            name: "Adharer opare",
        }
    });
});

router.get("", (req: Request, res: Response)=>{

});


module.exports = router;