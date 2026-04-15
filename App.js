import ejsMate from "ejs-mate";
import express from "express";
import methodOverride from "method-override";
import mongoose from "mongoose";
import path from "path";

import listingSchema from "./models/listSchema.js";

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Airbnb");
}

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(`Something went wrong : ${err}`);
  });

const app = express();
const port = 8080;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
  res.send("Home");
});

//INDEX
app.get("/listings", async (req, res) => {
  const listings = await listingSchema.find();
  res.render("listings/index", { listings });
});

//NEW
app.get("/listings/new", (req, res) => {
  res.render("listings/new");
});

app.post("/listings", async (req, res) => {
  let newListing = req.body.listing;
  await listingSchema.insertOne(newListing);
  res.redirect("/listings");
});

//EDIT
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  let listing = await listingSchema.findById(id);
  if (!listing) {
    return res.send("Listing not found");
  }
  res.render("listings/edit", { listing });
});

app.patch("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let updateListing = req.body.listing;
  console.log(updateListing);

  await listingSchema.findByIdAndUpdate(id, updateListing);
  res.redirect(`/listings/${id}`);
});

//DELETE
app.delete("/listings/:id", async (req, res) => {
  const { id } = req.params;
  await listingSchema.findByIdAndDelete(id);
  res.redirect("/listings");
});

//SHOW ROUTE
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  console.log(id);
  let listing = await listingSchema.findById(id);
  console.log(listing);
  res.render("listings/show", { listing });
});

app.listen(port, () => {
  console.log(`app listening at http://localhost:${port}`);
});
