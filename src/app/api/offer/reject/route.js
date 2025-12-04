import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const { productId, userId } = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('*').eq('email', userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const offer = await supabase.from("offer").select("id, offer, users (id), product (title, images, price, createdBy), storeId").eq("productId", productId).eq("userId", userId).single();

    if(offer.error){
        return new ApiResponse("Offer not found", null, false, 500);
    }

    if(offer.data.product.createdBy !== user.data.id){
        return new ApiResponse("Forbidden", null, false, 401);
    }

    const {error} = await supabase.from("offer").delete().eq("productId", productId).eq("userId", userId);

    if(error){
        return new ApiResponse("Error while rejecting offer", null, false, 400);
    }

    return new ApiResponse("Offer rejected successfully", null, true, 200);

}