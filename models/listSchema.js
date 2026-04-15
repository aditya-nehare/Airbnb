import mongoose from "mongoose";

const { Schema } = mongoose;

let listSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: "https://4kwallpapers.com/images/walls/thumbs_3t/6055.jpg",
  },
  price: {
    type: Number,
    required: true,
  },
});

const Listing = mongoose.model("Listing", listSchema);

export default Listing;
