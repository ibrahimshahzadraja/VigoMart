import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const {storeId} = await req.json();

    const products = await supabase.from('product').select('*').eq("storeId", storeId);

    if(products.error){
        return new ApiResponse(products.error.message, null, false, 500);
    }

    return new ApiResponse("Products fetched successfully", products.data, true, 200);
}