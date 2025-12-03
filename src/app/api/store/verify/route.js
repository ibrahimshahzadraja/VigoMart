import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const {storeId} = await req.json();
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role !== "admin"){
        return new ApiResponse("Forbidden", null, false, 400);
    }

    const store = await supabase.from("store").update({verified: true}).eq("id", storeId).select();

    if(store.error){
        return new ApiResponse("Error updating store verification status",  null, false, 400);
    }

    return new ApiResponse("Store verification status updated successfully", null, true, 200);
}