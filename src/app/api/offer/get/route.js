import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const { storeId } = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('*').eq('email', userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const offers = await supabase.from("offer").select("id, offer, quantity, users (id), product (id, title, images, price, createdBy), storeId").eq("storeId", storeId).is("isAccepted", null);

    if (!offers.data?.every(offer => offer.product.createdBy === user.data.id)) {
        return new ApiResponse("Forbidden", null, false, 401);
    }

    if(offers.error){
        return new ApiResponse("Error while fetching offers", null, false, 400);
    }
    
    return new ApiResponse("Offers fetched successfully", offers.data, true, 200);
}