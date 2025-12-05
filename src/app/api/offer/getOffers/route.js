import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req){
    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('*').eq('email', userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const offers = await supabase.from("offer").select("id, offer, isAccepted, quantity, users (id), product (id, title, images, price, createdBy), store (id, name)").eq("userId", user.data.id);

    if(offers.error){
        return new ApiResponse("Error while fetching offers", null, false, 400);
    }
    
    return new ApiResponse("Offers fetched successfully", offers.data, true, 200);
}