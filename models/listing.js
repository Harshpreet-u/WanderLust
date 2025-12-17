const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

// const imageSchema = new Schema({
//   filename: {
//     type: String,
//   },
//   url: {https://unsplash.com/photos/a-view-of-the-eiffel-tower-in-paris-EX_YnXpmatg
//     type: String,
//     required: true,
//     default: "https://via.placeholder.com/300x200?text=No+Image"
//   }
// }, { _id: false }); // Prevents auto _id generation for image subdocs

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    // type: String,
    // trim: true,
    // default: "https://plus.unsplash.com/premium_photo-1722795239761-42d289aef43c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    url: String,
    filename: String,
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ["Point"], // 'location.type' must be 'Point'
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
