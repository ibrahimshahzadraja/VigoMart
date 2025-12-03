import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role !== "admin"){
        return new ApiResponse("Forbidden", null, false, 400);
    }

    const stores = await supabase.from("store").select("id, name, coverPicture, verified, users (username, email)").eq("verified", false);

    if(stores.error){
        return new ApiResponse("Failed to fetch stores", null, false, 400);
    }

    return new ApiResponse("Stores fetched successfully", stores.data, true, 200);
}