import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function POST(req){
    const { product_id, quantity } = await req.json();

    const userEmail = req.headers.get("x-user-email");

    const user = await supabase.from("users").select().eq("email", userEmail).single();

    if(user.error){
        return new ApiResponse("User not found", null, false, 404);
    }

    const product = await supabase.from('product').select('*').eq('id', product_id).single();

    if(product.error || !product.data){
        return new ApiResponse('Product not found', null, false, 404);
    }

    if(product.data.quantity <= 0 || product.data.quantity < quantity){
        return new ApiResponse("Out of stock", null, false, 400);
    }

    const store = await supabase.from('store').select('*').eq('id', product.data.storeId).single();

    if(store.error || !store.data){
        return new ApiResponse('Store not found', null, false, 404);
    }

    const cartItemExists = await supabase.from('cart').select('*').eq('productId', product_id).eq('userId', user.data.id).single();

    if(cartItemExists.data){
        const updatedQuantity = cartItemExists.data.quantity + quantity;
        const updatedCartItem = await supabase.from('cart').update({ quantity: updatedQuantity }).eq('productId', product_id).eq('userId', user.data.id).select('*').single();
        if(updatedCartItem.error || !updatedCartItem.data){
            return new ApiResponse("Failed to update cart item", null, false, 500);
        }
        return new ApiResponse('Item added to cart', {...updatedCartItem.data, isUpdated: true}, true, 200);
    }

    const cartItem = await supabase.from('cart').insert({productId: product_id, quantity, storeId: store.data.id, userId: user.data.id}).select('*').single();

    if(cartItem.error || !cartItem.data){
        return new ApiResponse("Failed to add item to cart", null, false, 500);
    }

    return new ApiResponse('Item added to cart', {...cartItem.data, isUpdated: false}, true, 201);
}