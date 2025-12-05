import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const { productId, storeId } = await req.json();

    const userEmail = req.headers.get("x-user-email");
    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const offer = await supabase.from("offer").select("*").eq("userId", user.data.id).eq("productId", productId).single();

    if(offer.error || !offer.data){
        return new ApiResponse("Offer invalid", null, false, 400);
    }
    
    const order = await supabase.from("order").insert({status: "pending", productId, quantity: offer.data.quantity, total: offer.data.offer * offer.data.quantity, storeId, userId: user.data.id, paid: false }).select().single();

    if(order.error){
        return new ApiResponse("Error while placing order", null, false, 500);
    }

    const {error} = await supabase.from("offer").delete().eq("userId", user.data.id).eq("productId", productId);

    if(error){
        return new ApiResponse("Failed to delete offer", null, false, 400);
    }

    return new ApiResponse("Order placed successfully", {id: order.data.id}, true, 200);
}