import ApiResponse from "../../../../helpers/ApiResponse";
import { createServerClient } from "@supabase/ssr";

export async function POST(req){
    const {email, password} = await req.json();

    const res = new ApiResponse("Login Successfull", null, true, 200);

    const supabase = createServerClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_API_KEY,
        {
        cookies: {
            get(name) {
            return req.cookies.get(name)?.value;
            },
            set(name, value, options) {
            res.cookies.set(name, value, options);
            },
            remove(name, options) {
            res.cookies.delete(name);
            },
        },
        }
    );

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if(error){
        return new ApiResponse(error.message, null, false, 400);
    }

    return res;
}