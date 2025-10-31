"use client";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import Link from "next/link";
import Lottie from "lottie-react";
import animationData from "../../../public/animations/market.json";
import VigoMartLogo from "../components/VigoMartLogo";


export default function Signup() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (d) => {
        const response = await fetch("/api/users/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(d),
        });
        const result = await response.json();
        if (result.success) alert(result.message);
    };

    return (
        <div className="flex flex-col md:flex-row items-center justify-center min-h-screen w-full px-4">
            {/* Left Section - Animation */}
            <motion.div
                className="hidden md:flex w-1/2 items-center justify-center"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <Lottie
                    animationData={animationData}
                    loop={true}
                    className="w-[85%] h-auto drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                />
            </motion.div>

            {/* Right Section - Form */}
            <motion.div
                className="glass w-full md:w-[380px] p-8 md:p-10 flex flex-col items-center justify-center text-center space-y-6"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >

                <VigoMartLogo />

                <h1 className="text-3xl font-bold neon-text">Create Your Account</h1>
                <p className="text-gray-400 text-sm">
                    VigoMart — your next-generation shopping destination
                </p>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-5 w-full text-left"
                >
                    <div>
                        <input
                            type="text"
                            placeholder="Name"
                            {...register("username", {
                                required: "Name is required",
                                minLength: { value: 4, message: "Minimum 4 characters" },
                            })}
                            className="input"
                        />
                        {errors.username && (
                            <p className="text-red-400 text-xs mt-1">
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Email"
                            {...register("email", { required: "Email is required" })}
                            className="input"
                        />
                        {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 8, message: "Minimum 8 characters" },
                            })}
                            className="input"
                        />
                        {errors.password && (
                            <p className="text-red-400 text-xs mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="btn w-full">
                        Create Account
                    </button>
                </form>

                <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="text-[#00FFFF] hover:underline">
                        Log in
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}
