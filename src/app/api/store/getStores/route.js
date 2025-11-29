import ApiResponse from "@/helpers/ApiResponse";
import { supabase } from "@/supabase";

export async function GET(req) {
    const userEmail = req.headers.get('x-user-email');

    const user = await supabase.from("users").select('*').eq("email", userEmail).maybeSingle();

    if(user.error || !user.data){
        return new ApiResponse("User not found", null, false, 500);
    }

    const products = await supabase.from('product').select('price, sold, store (id, name, coverPicture)').eq('createdBy', user.data.id);

    if(products.error){
        return new ApiResponse("Failed to fetch products", null, false, 500);
    }

    const storeMap = {};

    products.data.forEach((product) => {
        const storeId = product.store.id;
        if (!storeMap[storeId]) {
        storeMap[storeId] = {
            storeId,
            storeName: product.store.name,
            coverPicture: product.store.coverPicture,
            totalProducts: 0,
            revenue: 0,
        };
        }

        storeMap[storeId].totalProducts += 1;
        storeMap[storeId].revenue += product.price * product.sold;
    });

    const stores = Object.values(storeMap);

    return new ApiResponse("Stores fetched successfully", stores, true, 200);
}