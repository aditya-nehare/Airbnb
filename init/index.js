import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

import ListingSchema from "../models/listSchema.js";

import rawdata from "./data.js";

const MONGO_URL = process.env.MONGO_URL;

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
