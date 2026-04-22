import Listing from "../models/listing.js";
import Review from "../models/review.js";
import ExpressError from "../utils/ExpressError.js";

export const addReview = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listing.findById(id);
  if (!listing) {
    return next(new ExpressError("Listing not found", 404));
  }

  const review = new Review(req.body.review);
  review.author = req.user._id;

  await review.save();

  listing.reviews.push(review._id);
  await listing.save();

  req.flash("success", "Review added");
  res.redirect(`/listings/${id}`);
};

export const deleteReview = async (req, res) => {
  const { id, reviewid } = req.params;

  await Review.findByIdAndDelete(reviewid);
  await Listing.findByIdAndUpdate(id, {
    $pull: { reviews: reviewid },
  });

  req.flash("error", "Review deleted");
  res.redirect(`/listings/${id}`);
};
