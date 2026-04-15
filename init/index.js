import mongoose from "mongoose";
import ListingSchema from "../models/listSchema.js";

import rawdata from "./data.js";

const MONGO_URL = "mongodb://127.0.0.1:27017/Airbnb";

function DB() {
  try {
    mongoose
      .connect(MONGO_URL)
      .then(() => {
        console.log("connected to DB ");
      })
      .catch((err) => {
        console.log(err);
      });

    ListingSchema.deleteMany({})
      .then(() => {
        console.log("Previous data deleted.");
      })
      .catch((err) => {
        console.log(err);
      });

    ListingSchema.insertMany(rawdata)
      .then(() => {
        console.log("data uploaded");
      })
      .catch((err) => {
        console.log(err);
      });

    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

DB();
