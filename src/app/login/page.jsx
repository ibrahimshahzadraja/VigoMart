"use client"
import React from "react"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { motion } from "framer-motion"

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
        <>
        <motion.div 
            className="flex h-[87vh] flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex gap-10 h-[80vh] justify-center items-center overflow-hidden">
                <motion.img 
                    src="/hero/signup.png" 
                    alt="Signup" 
                    className="h-full"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                />
                <motion.div 
                    className=""
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <motion.h1 
                        className="text-2xl font-semibold py-3"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        Login to your account
                    </motion.h1>
                    <motion.p 
                        className="text-sm pb-3"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        Enter your details below
                    </motion.p>
                    <motion.form 
                        onSubmit={handleSubmit(onSubmit)} 
                        className="py-8 h-full flex flex-col gap-8 w-[25vw]"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <div>
                            <input type="text" placeholder="Email" className="border-0 border-b-2 border-gray-200 w-full outline-0" {...register("email", {required: {value: true, message: "This field is required"}})} />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>
                        <div>
                            <input type="password" placeholder="Password" className="border-0 border-b-2 border-gray-200 w-full outline-0" {...register("password", {required: {value: true, message: "This field is required"}, minLength: {value: 8, message: "Password should be atleast 8 charaters long"}})} />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>
                        <button type="submit" className="btn">Log in</button>
                        <p>Don't have an account? <Link href={"/signup"} className="underline p-1">Sign up</Link></p>
                    </motion.form>
                </motion.div>
            </div>
        </motion.div>
        </>
    )
}