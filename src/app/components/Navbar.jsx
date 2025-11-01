"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { FiSearch } from "react-icons/fi";
import { IoMdMenu } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaCircleInfo } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";

const Navbar = () => {

    const [showNav, setShowNav] = useState(false);

    return (
        <>
            <nav className='flex justify-between items-center py-5 bg-white sm:px-10 px-5 border-b border-gray-300 sticky top-0 z-10'>
                <h1 className='text-xl font-bold'>VigoMart</h1>
                <div className='gap-5 lg:gap-10 md:flex hidden'>
                    <Link href={"/"} className='cursor-pointer'>Home</Link>
                    <Link href={"/contact"} className='cursor-pointer'>Contact</Link>
                    <Link href={"/about"} className='cursor-pointer'>About</Link>
                    <Link href={"/auth?auth_type=signup"} className='underline cursor-pointer'>Sign Up</Link>
                </div>
                <div className='flex justify-center items-center gap-3'>
                    <div className='relative'>
                        <input type="text" placeholder='What are you looking for?' className='bg-gray-100 sm:w-[243px] w-[40vw] py-1 px-3 pr-11 rounded-sm outline-none md:text-base sm:text-sm text-xs' />
                        <FiSearch className='absolute right-4 top-1/2 -translate-y-1/2' />
                    </div>
                    <FaRegHeart className='sm:h-4 h-3 cursor-pointer' />
                    <IoCartOutline className='sm:w-6 w-4 sm:h-6 h-4 cursor-pointer' />
                </div>
                <IoMdMenu className='md:hidden block' onClick={() => setShowNav(!showNav)} />
            </nav>
            <div
                className={`flex flex-col bg-gray-100 rounded-lg absolute gap-3 w-[180px] right-0 z-20 px-7 py-2 transform transition-all duration-300 ease-in-out ${
                    showNav ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0 pointer-events-none'
                }`}
                >
                <Link href={"/"} className='flex justify-start items-center gap-2'><FaHome />Home</Link>
                <Link href={"/contact"} className='flex justify-start items-center gap-2'><FaPhoneAlt />Contact</Link>
                <Link href={"/about"} className='flex justify-start items-center gap-2'><FaCircleInfo />About</Link>
                <Link href={"/signup?auth_type=signup"} className='cursor-pointer flex justify-start items-center gap-2'><FaUser />Sign Up</Link>
            </div>
        </>
    )
}

export default Navbar
