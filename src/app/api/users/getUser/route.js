import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single()

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    return new ApiResponse("User fetched successfully", user.data, true, 200);
}