import mongoose from "mongoose";
import User from "./user.js";

let listSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100,
  },
  description: {
    type: String,
    required: true,
    minlength: 10,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  country: {
    type: String,
    required: true,
    trim: true,
  },
  image: {
    type: String,
    default: "https://4kwallpapers.com/images/walls/thumbs_3t/6055.jpg",
  },
  imageFilename: String,
  price: {
    type: Number,
    required: true,
    min: [0, "Price cannot be negative"],
    max: [1000000, "Price too high"],
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
}
});

listSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await mongoose.model("Review").deleteMany({
      _id: { $in: listing.reviews },
    });
  }
});

const Listing = mongoose.model("Listing", listSchema);

export default Listing;
