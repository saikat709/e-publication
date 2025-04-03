import express from "express";
import session from "express-session";
import flash from "connect-flash";
import dotenv from "dotenv";
import path from "path";
import "./types/express-session/session";
import "./config/passport";
import passport from "passport";
import webpush  from "web-push";

import sequelize from "./config/database";
import ensureAuthenticated from "./middleware/ensureAuthenticated";
import errorHandler from "./middleware/errorHandler";
import getFlashedMessages from "./middleware/getFlashedMessages";
import ensureIsAdmin from "./middleware/ensureIsAdmin";
import loggingMiddleware from "./middleware/loggingMiddleware";
import { Sequelize } from "sequelize";
import cookieParser from "cookie-parser";
import { loginFromRememberToken } from "./utils/rememberMe";

dotenv.config();

const app = express();
app.set("view engine", "ejs");
app.set("views",[ path.join(__dirname, "../views"),
    // path.join(__dirname, "../views/layout"), 
    // path.join(__dirname, "../views/components"),
    path.join(__dirname, "../views/admin") 
]);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));
app.use(cookieParser());
app.use(session(
  { 
    secret: process.env.SESSION_SECRET || "secret", 
    resave: false, 
    saveUninitialized: false,
    cookie: { secure: false }
  }
));
app.use(passport.initialize());
app.use(passport.session());


app.use(loginFromRememberToken); 
app.use(flash());

webpush.setVapidDetails(
  "mailto:saikatislam709@gmail.com", 
  process.env.WEBPUSH_PUBLIC_VALID_KEY!,
  process.env.WEBPUSH_PRIVATE_VALID_KEY!,
);

app.use(loggingMiddleware);
app.use(getFlashedMessages);
app.use((req, res, next)=>{
  res.locals.user = req.user;
  res.locals.path = req.path;
  next();
});

app.use("/", require("./routes/index"));
app.use("/auth", require("./routes/auth"));
app.use("/books", ensureAuthenticated, require("./routes/books") );
app.use("/admin", ensureAuthenticated, require("./routes/admin") );
app.use("/dashboard", 
  ensureAuthenticated, ensureIsAdmin,
  require("./routes/dashboard")
);
app.use("/push", require("./routes/push"));
app.use((req, res, next)=>{
  res.status(404).render("page404", {
    error: "Page not found."
  });
});

// app.use(errorHandler);

const startServer = async (app : any, sequelize: Sequelize ) => {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");

    // Sync all models Use { force: true } to drop & recreate tables or { alter: true } to update
    await sequelize.sync({alter: true});
    console.log("Database synchronize complete.");

    app.listen(3000, () => console.log("Server running on port 3000"));
  } catch ( error: any ) {
    console.error("Database connection error:", error);
  }
};  
startServer(app, sequelize);