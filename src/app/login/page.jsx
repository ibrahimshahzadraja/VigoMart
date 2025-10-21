"use client"
import React from "react"
import { useForm } from "react-hook-form"

export default function Login() {
    
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const onSubmit = async(d) => {
        const response = await fetch("/api/users/login", {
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
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" placeholder="Enter Email" {...register("email", {required: {value: true, message: "This field is required"}, pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address"}})} />
            <br />
            {errors.email && <p>{errors.email.message}</p>}
            <input type="password" placeholder="Enter Password" {...register("password", {required: {value: true, message: "This field is required"}, minLength: {value: 8, message: "Password must be at least 8 characters"}})} />
            <br />
            {errors.password && <p>{errors.password.message}</p>}
            <button type="submit">Login</button>
        </form>
    )
}