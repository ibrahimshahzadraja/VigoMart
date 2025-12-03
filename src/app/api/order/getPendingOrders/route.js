import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = await req.headers.get("x-user-email");

    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(user.data.role != "admin"){
        return new ApiResponse("Forbidden", null, false, 401);
    }

    const orders = await supabase.from("order").select("*").eq("status", "pending");

    if(orders.error){
        return new ApiResponse("Error while gettig orders", null, false, 400);
    }

    return new ApiResponse("Orders fetched successfully", orders.data, true, 200);
}