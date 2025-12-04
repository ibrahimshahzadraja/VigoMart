import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req) {
    const { phoneNumber, address, saveInfo, items } = await req.json();

    const userEmail = req.headers.get("x-user-email");
    const user = await supabase.from("users").select("*").eq("email", userEmail).single();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 401);
    }

    if(saveInfo){
        const {error} = await supabase.from("users").update({address, phoneNumber}).eq("email", userEmail);
        if(error){
            return new ApiResponse("Failed to save info", null, false, 500);
        }
    }

    let orderId;

    for(const item of items){
        const order = await supabase.from("order").insert({productId: item.product.id, quantity: item.quantity, total: item.quantity * item.product.price, storeId: item.store.id, status: "pending", userId: user.data.id}).select();
        const productData = await supabase.from("product").select("*").eq("id", item.product.id).single();
        console.log(productData)
        const newSold = productData.data.sold + 1;

        const {error} = await supabase.from("product").update({ sold: newSold }).eq("id", item.product.id);

        if(order.error || error){
            return new ApiResponse("Order Placing Failed", null, false, 500);
        }
        orderId = order.data[0].id;
        const cartItem = await supabase.from("cart").delete().eq("id", item.id);
        if(cartItem.error){
            console.log(cartItem.error)
        }
    }

    return new ApiResponse("Order placed successfully", orderId, true, 200);
}