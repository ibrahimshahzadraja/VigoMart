import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";
import { uploadOnCloudinary } from "@/utils/uploadOnCloudinary";

export async function POST(req) {
    const formData = await req.formData();
    const title = formData.get("title");
    const description = formData.get("description");
    const category = formData.get("category");
    const price = formData.get("price");
    const quantity = formData.get("quantity");
    const storeId = formData.get("storeId");
    const images = formData.getAll("images");

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single();
    const store = await supabase.from("store").select().eq("id", storeId).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    if(store.error){
        return new ApiResponse("Store not found", null, false, 404);
    }

    if(store.data.createdBy !== user.data.id){
        return new ApiResponse("You don't own this store", null, false, 400);
    }

    if(!store.data.verified){
        return new ApiResponse("Store is not verified by Admin", null, false, 400);
    }

    if (!title || !description || !category || !price || !quantity || !storeId) {
        return new ApiResponse("All fields are required", null, false, 400);
    }

    let urls = [];
    for (let img of images) {
        const url = await uploadOnCloudinary(img, "products");
        if (!url) {
            return new ApiResponse("Image upload failed", null, false, 500);
        }
        urls.push(url);
    }

    const product = await supabase.from("product").insert({
            title,
            description,
            category,
            price: parseFloat(price),
            quantity: parseInt(quantity),
            storeId: parseInt(storeId),
            createdBy: user.data.id,
            images: urls,
        }).select().single();

    if(product.error){
        return new ApiResponse(product.error.message, null, false, 400);
    }

    return new ApiResponse("Product added successfully", product.data, true, 201);
    
}