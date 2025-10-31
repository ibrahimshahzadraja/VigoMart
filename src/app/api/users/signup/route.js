import ApiResponse from "../../../../helpers/ApiResponse";
import { supabase } from "../../../../supabase";

export async function POST(req) {
  try {
    const { username, email, password } = await req.json();

    console.log(`username: ${username}, email: ${email}, password: ${password}`);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: "http://localhost:3000/login",
      },
    });

    if (error) {
      console.log(`Signup error: ${JSON.stringify(error)}`);
      return new ApiResponse(error.message, null, false, 400);
    }

    console.log(`Signup data: ${JSON.stringify(data)}`);

    const { data: insertedUser, error: insertError } = await supabase
      .from("users")
      .insert([{ username, email }])
      .select()
      .single();

    if (insertError) {
      console.log(`DB insert error: ${JSON.stringify(insertError)}`);
      return new ApiResponse(insertError.message, null, false, 400);
    }

    // 3️⃣ Return success response
    return new ApiResponse(
      "Signup successful. Please verify your email.",
      insertedUser,
      true,
      201
    );
  } catch (err) {
    console.error("Unexpected server error:", err);
    return new ApiResponse("Internal Server Error", null, false, 500);
  }
}
