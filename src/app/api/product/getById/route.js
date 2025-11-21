import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const {productId} = await req.json();

    const products = await supabase.from('product').select('*').eq("id", productId);

    if(products.error){
        return new ApiResponse(products.error.message, null, false, 500);
    }

    if(products.data.length === 0){
        return new ApiResponse("No product found with the given ID", null, false, 404);
    }

    return new ApiResponse("Products fetched successfully", products.data, true, 200);
}