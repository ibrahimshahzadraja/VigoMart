import ApiResponse from "@/helpers/ApiResponse";
import { uploadOnCloudinary } from "@/utils/uploadOnCloudinary";
import { supabase } from "@/supabase";

export async function POST(req) {
    const formData = await req.formData();
    const name = formData.get("name");
    const coverPicture = formData.get("coverPicture");
    const province = formData.get("province");

    if (!name || !coverPicture?.size || !province) {
        return new ApiResponse("All fields are required", null, false, 400);
    }

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single()

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    const imageUrl = await uploadOnCloudinary(coverPicture);

    if(!imageUrl){
        return new ApiResponse("Image upload failed", null, false, 500);
    }


    const store = await supabase.from("store").insert({
            name,
            coverPicture: imageUrl,
            province,
            createdBy: user.data.id,
        }).select().single();

    return new ApiResponse("Store created successfully", store.data, true, 201);

}