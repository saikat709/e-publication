import passport, { DoneCallback, Profile, use } from "passport";
import { Strategy as LocalStrategy, VerifyFunction } from "passport-local";
import { Strategy as GoogleStrategy, VerifyCallback } from "passport-google-oauth20";
import { Strategy as RememberMeStratery } from "passport-remember-me";
import bcrypt from "bcryptjs";

import User from "../models/User";
import RememberMe from "../models/RememberMe";

passport.serializeUser((user: any, done) => done(null, user.id));

passport.deserializeUser(async (id:number, done) => {
    const user: User | null = await User.findByPk(id);
    done(null, user);
});

passport.use(new LocalStrategy( { usernameField: "email" }, 
    async ( email: string, password: string, done: any ) => {

        const user: User | null = await User.findOne({ where: { email } });
        if ( !user ){
            return done(null, false, { message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        return isMatch ? done(null, user) : done(null, false, { message: "Incorrect password" });
    }
));

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID  || " ",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || " ",
    callbackURL: "/auth/google/callback",
}, async ( accessToken: string, refreshToken: string, profile: Profile, done: VerifyCallback) => {
    let user: User | null = await User.findOne({ where: { googleId: profile.id } });
    
    if (!user) {
        user = await User.create({ 
            name: profile.displayName, 
            email: profile.emails?.[0].value, 
            googleId: profile.id 
        });
    }
    done(null, user);
}));


const verifyUserToken = async (token: string, done: DoneCallback) => {
    const tokenIns = await RememberMe.findOne({
        where: { token },
        include: {
            model: User,
            as: "user",
        }
    });
    const user = (tokenIns as any)?.user;
    if ( user ){
        return done(null, user);
    } else {
        return done(null, false);
    }
};

passport.use(new RememberMeStratery( verifyUserToken, async (err, token) =>{
    console.log("Passport issue", err.message);
} ));