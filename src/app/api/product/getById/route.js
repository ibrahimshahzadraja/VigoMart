import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const {productId} = await req.json();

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

    return new ApiResponse("Products fetched successfully", {productDetails: product.data, similarProducts: similarProducts.data}, true, 200);
}