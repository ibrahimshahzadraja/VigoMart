import mongoose from "mongoose";
import bcrypt from "bcrypt"
import { sendMessage } from "@/utils/sendSMS";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    profilePicture: {
        type: String,
        default: ""
    },
    refreshToken: {
        type: String,
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verifyCode: {
        type: String,
        required: true
    },
    verifyCodeExpiry: {
        type: Date,
        default: () => Date.now() + 10 * 60 * 1000
    }
}, {timestamps: true});

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10);
    next();
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password);
}

userSchema.methods.renewVerifyCode = async function(){
    this.verifyCode = Math.floor(100000 + Math.random() * 900000);
    this.verifyCodeExpiry = Date.now() + 10 * 60 * 1000;

    await sendMessage(this.phoneNumber, this.verifyCode);
    await this.save({ validateBeforeSave: false });
}

userSchema.methods.isVerifyCodeCorrect = async function(verifyCode){
    return this.verifyCode == verifyCode;
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign({
        _id: this._id,
        username: this.username
    }, process.env.ACCESS_TOKEN_SECRET, {expiresIn: process.env.ACCESS_TOKEN_EXPIRY})
}

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign({
        _id: this._id
    }, process.env.REFRESH_TOKEN_SECRET, {expiresIn: process.env.REFRESH_TOKEN_EXPIRY})
}

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;