"use client";
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/all"
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useMediaQuery } from "react-responsive";

export default function Signup() {

    const searchParams = useSearchParams();
    const [isLogin, setIsLogin] = useState(true);

    const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        clearErrors
    } = useForm()

    const onSubmit = async(d) => {
        const url = isLogin ? "/api/users/login" : "/api/users/signup";
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(d),
        })
        const result = await response.json();

        if(result.success && isLogin){
            localStorage.setItem('user', JSON.stringify(result.data));
            window.dispatchEvent(new Event("updateUser"));
        }
        
        if(result.success){
            toast.success(result.message);
            router.push("/");
        } else{
            toast.error(result.message);
        }
    }

    function loginAnimation() {
        if(isLogin){
            gsap.to(".image", {x: 450, duration: 2, ease: "power2.inOut"});
            gsap.to(".form", {x: -450, duration: 2, ease: "power2.inOut"});
            gsap.to(".username-input", {opacity: 1, duration: 1});
            gsap.to(".email-input", {y: 0, duration: 1});
        } else{
            gsap.to(".image", {x: 0, duration: 2, ease: "power2.inOut"});
            gsap.to(".form", {x: 0, duration: 2, ease: "power2.inOut"});
            gsap.to(".username-input", {opacity: 0, duration: 1});
            gsap.to(".email-input", {y: -40, duration: 1});
        }
        clearErrors("username");
        setIsLogin(!isLogin);
    }

    useGSAP(() => {
        if (typeof window === "undefined") return;
        if(isMobile) return;
        const authType = searchParams.get("auth_type");
        setIsLogin(authType === "signup" ? true : false);
        gsap.fromTo(".image", {opacity: 0, x: -50}, {opacity: 1, x: 0, duration: 1})
        gsap.fromTo(".form", {opacity: 0, x: 50}, {opacity: 1, x: 0, duration: 1})
        loginAnimation();
    }, [searchParams]);

  useGSAP(() => {
    if (typeof window === "undefined") return;
    if(isMobile) return;
    const tl = gsap.timeline();

    tl.to(".auth-text", {
      duration: 0.4,
      onComplete: () => {
        document.querySelector(".auth-text").textContent = isLogin
          ? "Log in to Vigo Mart"
          : "Create an account";
      },
    })
    .call(() => {
    const split = new SplitText(".auth-text", { type: "chars" });
    gsap.from(split.chars, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        stagger: 0.03,
    });
    });
  }, [isLogin]);

  useGSAP(() => {
    if (typeof window === "undefined") return;
    if(isMobile) return;
    const tl = gsap.timeline();

    tl.to(".button", {
      duration: 0.4,
      onComplete: () => {
        document.querySelector(".button").textContent = isLogin
          ? "Log in"
          : "Create Account";
      },
    })
    .call(() => {
    const split = new SplitText(".button", { type: "chars" });
    gsap.from(split.chars, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        stagger: 0.03,
    });
    });
  }, [isLogin]);

    useGSAP(() => {
    if (typeof window === "undefined") return;
    if(isMobile) return;
    const tl = gsap.timeline();

    tl.to(".auth-bottom-text", {
        duration: 0.4,
        onComplete: () => {
        const bottomText = document.querySelector(".auth-bottom-text");
        const actionText = isLogin ? "Don't have an account?" : "Already have an account?";
        const linkText = isLogin ? "Sign up" : "Log in";

        bottomText.innerHTML = `${actionText}&nbsp;&nbsp;<span class="auth-link text-blue-600 cursor-pointer">${linkText}</span>`;

        bottomText.querySelector(".auth-link").addEventListener("click", loginAnimation);
        },
    })
        .call(() => {
        const split = new SplitText(".auth-bottom-text", { type: "chars" });
        gsap.from(split.chars, {
            opacity: 0,
            y: 20,
            duration: 1,    
            ease: "power3.out",
            stagger: 0.03,
        });
        });
    }, [isLogin]);

    return (
        <>
            <div className="flex justify-center items-center my-10 gap-10 h-[71vh] max-h-[420px]">
                <img src="/Side Image.png" alt="" className="image w-[32vw] sm:flex hidden flex-col items-center shadow-[0_0_15px_rgba(0,0,0,0.2)] rounded-xl h-full object-cover" />
                <div className="form sm:w-[32vw] w-[80vw] h-full flex flex-col relative items-center shadow-[0_0_15px_rgba(0,0,0,0.2)] rounded-xl lg:px-14 sm:px-5 px-10 z-10 bg-white">
                    <div className="w-full my-2">
                        <h1 className="auth-text lg:text-2xl text-lg font-semibold my-3">Log in to Vigo Mart</h1>
                        <p className="lg:text-sm text-xs mb-2">Enter your details below</p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-between gap-6 w-full h-[30%] my-5">
                        <div className="username-input w-full">
                            <input type="text" className="outline-none w-full border-b-2 border-gray-200 md:text-base text-sm" placeholder="Enter username" {...register("username", {required: !isLogin ? { value: true, message: "This field is required" } : false, minLength: !isLogin ? { value: 4, message: "Username must be at least 4 characters" } : undefined})} />
                            {errors.username && <p className="text-red-500">{errors.username.message}</p>}
                        </div>
                        <div className="email-input w-full">
                            <input type="text" className="outline-none w-full border-b-2 border-gray-200 md:text-base text-sm" placeholder="Enter Email" {...register("email", {required: {value: true, message: "This field is required"}, pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address"}})} />
                            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                        </div>
                        <div className="w-full">
                            <input type="password" className="outline-none w-full border-b-2 border-gray-200 md:text-base text-sm" placeholder="Enter Password" {...register("password", {required: {value: true, message: "This field is required"}, minLength: {value: 8, message: "Password must be at least 8 characters"}})} />
                            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
                        </div>
                        <button type="submit" className="bg-secondary button text-white p-1 py-2 my-2 w-full rounded-sm cursor-pointer md:text-base text-sm" onClick={() => {if(isLogin) clearErrors("username")}}>Create Account</button>
                    </form>
                    <div className="text-gray-600 text-center w-full my-3 auth-bottom-text absolute bottom-2 md:text-base text-xs"></div>
                </div>
            </div>
        </>
    )
}