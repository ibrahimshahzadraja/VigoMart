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

    const imageUrl = await uploadOnCloudinary(coverPicture);

    const store = await supabase.from("store").insert({
            name,
            coverPicture: imageUrl,
            province,
            createdBy: 9,
        }).select().single();

    return new ApiResponse("Store created successfully", store.data, true, 201);

}