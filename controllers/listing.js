import Listing from "../models/listing.js";
import { cloudinary } from "../cloudConfig.js";
import ExpressError from "../utils/ExpressError.js";

export const index = async (req, res) => {
  const listings = await Listing.find();
  res.render("listings/index", { listings });
};

export const show = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listing.findById(id).populate({
    path: "reviews",
    populate: { path: "author" },
  });

  if (!listing) {
    return next(new ExpressError("Listing not found", 404));
  }

  res.render("listings/show", { listing });
};

export const renderNewForm = (req, res) => {
  res.render("listings/new");
};

export const createListing = async (req, res) => {
  if (!req.file) {
    req.flash("error", "Image is required");
    return res.redirect("/listings/new");
  }

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  newListing.image = req.file.path;
  newListing.imageFilename = req.file.filename;

  await newListing.save();

  req.flash("success", "New listing created");
  res.redirect("/listings");
};

export const renderEditForm = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    return next(new ExpressError("Listing not found", 404));
  }

  res.render("listings/edit", { listing });
};

export const updateListing = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listing.findById(id);
  if (!listing) {
    return next(new ExpressError("Listing not found", 404));
  }

  Object.assign(listing, req.body.listing);

  if (req.file) {
    if (listing.imageFilename) {
      await cloudinary.uploader.destroy(listing.imageFilename);
    }
    listing.image = req.file.path;
    listing.imageFilename = req.file.filename;
  }

  await listing.save();

  req.flash("success", "Listing updated");
  res.redirect(`/listings/${id}`);
};

export const deleteListing = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listing.findByIdAndDelete(id);
  if (!listing) {
    return next(new ExpressError("Listing not found", 404));
  }

  if (listing.imageFilename) {
    await cloudinary.uploader.destroy(listing.imageFilename);
  }

  req.flash("error", "Listing deleted");
  res.redirect("/listings");
};
