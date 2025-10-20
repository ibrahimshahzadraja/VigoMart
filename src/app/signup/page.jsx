"use client"
import React from "react"
import { useForm } from "react-hook-form"
import { supabase } from "@/supabase"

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
            const { data, error } = await supabase.auth.signUp({
                email: d.email,
                password: d.password,
                options: {
                    emailRedirectTo: `${location.origin}/login`,
                },
            });
            console.log(data, error);
            alert(result.message)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" placeholder="Enter username" {...register("username", {required: {value: true, message: "This field is required"}, minLength: {value: 4, message: "Username must be at least 4 characters"}})} />
            <br />
            {errors.username && <p>{errors.username.message}</p>}
            <input type="text" placeholder="Enter Email" {...register("email", {required: {value: true, message: "This field is required"}, pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address"}})} />
            <br />
            {errors.email && <p>{errors.email.message}</p>}
            <input type="password" placeholder="Enter Password" {...register("password", {required: {value: true, message: "This field is required"}, minLength: {value: 8, message: "Password must be at least 8 characters"}})} />
            <br />
            {errors.password && <p>{errors.password.message}</p>}
            <button type="submit">Signup</button>
        </form>
    )
}