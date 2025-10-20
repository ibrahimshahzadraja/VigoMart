import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    imageGallery: {
        type: [String],
        default: []
    },
    reviewedProduct: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    }
}, {timestamps: true})

const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);

export default Review;