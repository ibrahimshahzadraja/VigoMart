import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const { productId, offer, quantity } = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from('users').select('*').eq('email', userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    const product = await supabase.from("product").select("*").eq("id", productId).single();

    if(offer < product.data.price * 0.9 || offer > product.data.price){
        return new ApiResponse("Invalid Offer", null, false, 400);
    }

    const offerExist = await supabase.from("offer").select("*").eq("userId", user.data.id).eq("productId", productId).single();

    if(offerExist.data){
        return new ApiResponse("Offer was already made to this product");
    }

    if(quantity < 1 || quantity > 10 || quantity > product.data.quantity){
        return new ApiResponse("Invalid quantity", null, false, 400);
    }
    
    const {error} = await supabase.from("offer").insert({userId: user.data.id, productId, offer, quantity, storeId: product.data.storeId});
    
    if (error){
        return new ApiResponse("Error while making Offer", null, false, 400);
    }
    
    return new ApiResponse("Offer sent successfully", null, true, 200);
}