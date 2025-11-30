import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const { phoneNumber, address, saveInfo, items } = await req.json();

    const userEmail = req.headers.get("x-user-email");
    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 404);
    }

    if(saveInfo){
        const {error} = await supabase.from("users").update({address, phoneNumber}).eq("email", userEmail);
        if(error){
            return new ApiResponse("Failed to save info", null, false, 500);
        }
    }

    for(const item of items){
        const {error} = await supabase.from("order").insert({productId: item.product.id, quantity: item.quantity, total: item.quantity * item.product.price, storeId: item.store.id, state: "pending", userId: user.data.id});
        if(error){
            return new ApiResponse("Order Placing Failed", null, false, 500);
        }
        const cartItem = await supabase.from("cart").delete().eq("id", item.id);
        if(cartItem.error){
            console.log(cartItem.error)
        }
    }

    return new ApiResponse("Order placed successfully", null, true, 200);
}