import ejsMate from "ejs-mate";
import express from "express";
import methodOverride from "method-override";
import path from "path";

import listings from "./init/data.js";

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

//INDEX ROUTE
app.get("/listings", (req, res) => {
  res.render("listings/index", { listings });
});

//NEW ROUTE
app.get("/listings/new", (req, res) => {
  res.render("listings/new");
});

app.post("/listings/data", (req, res) => {
  let newListing = req.body.listing;
  console.log(req.body);

  listings.push({
    ...newListing,
    id: listings.length + 1,
  });
  res.redirect("/listings");
});

//EDIT
app.get("/listings/:id/edit", (req, res) => {
  let { id } = req.params;
  let listing = listings.find((l) => l.id == id);
  if (!listing) {
    return res.send("Listing not found");
  }
  res.render("listings/edit", { listing });
});

app.patch("/listings/:id", (req, res) => {
  let { id } = req.params;
  let updateListing = req.body.listing;

  let listing = listings.findIndex((l) => l.id == id);
  listings[listing] = {
    ...listings[listing],
    ...updateListing,
  };
  res.redirect(`/listings/${id}`);
});

//DELETE
app.delete("/listings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let listing = listings.findIndex(l => l.id !== id);
  listings.splice(listing, 1);
  res.redirect("/listings");
});

//SHOW ROUTE
app.get("/listings/:id", (req, res) => {
  let { id } = req.params;
  let listing = listings.find((l) => l.id == id);
  console.log(listing);
  res.render("listings/show", { listing });
});

app.listen(port, () => {
  console.log(`app listening at http://localhost:${port}`);
});
