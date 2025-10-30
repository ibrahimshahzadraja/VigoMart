"use client"
import React from "react"
import { useForm } from "react-hook-form"
import Link from "next/link"

export default function Signup() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const onSubmit = async(d) => {
        const response = await fetch("/api/users/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(d),
        })
        const result = await response.json()
        
        if(result.success){
            alert(result.message)
        }
    }

    return (
        <>
        <div className="flex h-[87vh] flex-col items-center justify-center">
            <div className="flex gap-10 h-[80vh] justify-center items-center overflow-y-hidden">
                <img src="/hero/signup.png" alt="Signup" className="h-full" />
                <div className="">
                    <h1 className="text-2xl font-semibold py-3">Create an account</h1>
                    <p className="text-sm pb-3">Enter your details below</p>
                    <form onSubmit={handleSubmit(onSubmit)} className="py-8 h-full flex flex-col gap-8 w-[25vw]">
                        <div>
                            <input type="text" placeholder="Name" className="border-0 border-b-2 border-gray-200 w-full outline-0" {...register("username", {required: {value: true, message: "This field is required"}, minLength: {value: 4, message: "Username should be atleast 4 charaters long"}})} />
                            {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
                        </div>
                        <div>
                            <input type="text" placeholder="Email" className="border-0 border-b-2 border-gray-200 w-full outline-0" {...register("email", {required: {value: true, message: "This field is required"}})} />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>
                        <div>
                            <input type="password" placeholder="Password" className="border-0 border-b-2 border-gray-200 w-full outline-0" {...register("password", {required: {value: true, message: "This field is required"}, minLength: {value: 8, message: "Password should be atleast 8 charaters long"}})} />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>
                        <button type="submit" className="btn">Create Account</button>
                        <p>Already have an account? <Link href={"/login"} className="underline p-1">Log in</Link></p>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}