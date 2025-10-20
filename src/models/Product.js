import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    coverPicture: {
        type: String,
        required: true
    },
    imageGallery: {
        type: [String],
        default: []
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    sold: {
        type: Number,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    stars: {
        type: Number,
        default: 0
    },
    description: {
        type: String,
    },
    category: {
        type: String
    },
}, {timestamps: true})

productSchema.pre("save", async function(next){
    if(!this.isModified("stars")) return next();

    this.reviewCount = this.reviewCount + 1;
})

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;