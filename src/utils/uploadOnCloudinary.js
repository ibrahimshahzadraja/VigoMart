import { v2 as cloudinary } from "cloudinary";
import { Buffer } from 'buffer';
import path from 'path';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export async function uploadOnCloudinary(file) {
    try {
        if(!file){
            return null;
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const base64File = `data:${file.type};base64,${buffer.toString('base64')}`;

        const uploadedFile = await cloudinary.uploader.upload(base64File, {
            resource_type: 'image',
            folder: "shop"
        })

        if(!uploadedFile){
            return null;
        }

        return uploadedFile.secure_url;
    } catch (error) {
        console.log("Error uploading file on cloudinary", error);
        return null;
    }
}