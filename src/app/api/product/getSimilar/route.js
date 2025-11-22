import { supabase } from "@/supabase";
import ApiResponse from "@/helpers/ApiResponse";

export async function POST(req) {
    const { q } = await req.json();

    const similarProducts = await supabase.rpc("search_products", {
        search_term: q,
        threshold: 0.13,
        limit_count: 12
    })

    if(similarProducts.error){
        return new ApiResponse("Error fetching products", null, false, 500);
    }

    return new ApiResponse("Products fetched successfully", similarProducts.data, true, 200);
}