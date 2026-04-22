import flash from "connect-flash";
import MongoStore from "connect-mongo";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import ejsMate from "ejs-mate";
import express from "express";
import session from "express-session";
import methodOverride from "method-override";
import mongoose from "mongoose";
import multer from "multer";
import passport from "passport";
import LocalStrategy from "passport-local";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

dotenv.config();

import listingRoutes from "./routes/listing.js";
import reviewRoutes from "./routes/review.js";
import userRoutes from "./routes/user.js";

import { storage } from "./cloudConfig.js";
import Listing from "./models/listing.js";
import User from "./models/user.js";
import wrapAsync from "./utils/wrapAsync.js";

import { fileFilter } from "./middleware.js";

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(`Something went wrong : ${err}`);
  });

const app = express();
const port = process.env.PORT;
const upload = multer({ storage, fileFilter });
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const store = MongoStore.create({
  mongoUrl: process.env.MONGO_URL,
  crypto: {
    secret: process.env.SESSION_SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("ERROR in MONGO SESSION STOTE", err);
});

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());
app.use(
  session({
    store,
    name: "session",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});
app.use((err, req, res, next) => {
  if (err.name === "MulterError") {
    return res.status(400).send(err.message);
  }
  next(err);
});

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get(
  "/",
  wrapAsync(async (req, res) => {
    const listings = await Listing.find();
    res.render("home", { listings });
  })
);

//INDEX
app.get(
  "/listings",
  wrapAsync(async (req, res) => {
    const listings = await Listing.find();
    res.render("listings/index", { listings });
  })
);

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/", userRoutes);

//GLOBAL ERROR MIDDLEWARE
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).send(message);
});

app.listen(port, () => {
  console.log(`app listening at http://localhost:${port}`);
});
