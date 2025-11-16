import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function POST(req) {
    const body = await req.json();

    const res = NextResponse.next();

    const supabase = createServerClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_API_KEY,
        {
        cookies: {
            get: (name) => req.cookies.get(name)?.value,
            set: (name, value, options) => res.cookies.set(name, value, options),
            remove: (name, options) => res.cookies.delete(name),
        },
        }
    );

    const { data, error } = await supabase.auth.signInWithPassword({
        email: body.email,
        password: body.password,
    });

    if (error) {
        return NextResponse.json({ message: error.message }, { status: 400 });
    }

    const user = await supabase.from("users").select().eq("email", data.user.email).single();

    if (user.error) {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const final = NextResponse.json({message: "Login Successful", data: user.data, success: true, status: 200},{status: 200});

    res.cookies.getAll().forEach((cookie) => {
        final.cookies.set(cookie);
    });

    return final;
}
