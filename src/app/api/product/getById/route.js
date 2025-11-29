import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const {productId} = await req.json();

    const userEmail = req.headers.get("x-user-email") || null;

    const product = await supabase.from('product').select('*').eq("id", productId).maybeSingle();

    if(product.error){
        return new ApiResponse(product.error.message, null, false, 500);
    }

    const similarProducts = await supabase.rpc("search_products", {
        search_term: product.data.title,
        threshold: 0.13,
        limit_count: 12
    });
    if(similarProducts.error){
        return new ApiResponse("Error fetching similar products", null, false, 500);
    }

    if(userEmail){
        const user = await supabase.from('users').select('id').eq('email', userEmail).single();
        if (!user.error){
            const wishlistItems = await supabase.from('wishlist').select('productId').eq('userId', user.data.id);
            if (!wishlistItems.error){
                const wishlistProductIds = wishlistItems.data.map(item => item.productId);
                similarProducts.data = similarProducts.data.map(prod => ({
                    ...prod,
                    inWishlist: wishlistProductIds.includes(prod.product_row.id)
                }));
            }
        }
    }

    return new ApiResponse("Products fetched successfully", {productDetails: product.data, similarProducts: similarProducts.data}, true, 200);
}