"use client"
import React, {useState} from 'react'
import { FaHome } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoChatbubbleEllipses } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import Link from 'next/link'

const NavMobile = () => {

    const [active, setActive] = useState('home');

    const getColor = (name) => active === name ? 'text-secondary font-bold' : 'text-gray-500';

    return (
        <div className='fixed bottom-0 w-full h-[50px] bg-slate-100 rounded-t-lg sm:hidden block'>
            <div className='flex justify-around items-center h-full'>
                <Link href={"/"} className='flex-1 flex flex-col justify-center items-center' onClick={() => setActive('home')}>
                    <FaHome className={`w-5 h-5 cursor-pointer ${getColor('home')}`} />
                    <span className={`text-[8px] ${getColor('home')}`}>Home</span>
                </Link>
                <Link href={"/"} className='flex-1 flex flex-col justify-center items-center' onClick={() => setActive('messages')}>
                    <IoChatbubbleEllipses className={`w-5 h-5 cursor-pointer ${getColor('messages')}`} />
                    <span className={`text-[8px] ${getColor('messages')}`}>Messages</span>
                </Link>
                <Link href={"/"} className='flex-1 flex flex-col justify-center items-center' onClick={() => setActive('cart')}>
                    <FaCartShopping className={`w-5 h-5 cursor-pointer ${getColor('cart')}`} />
                    <span className={`text-[8px] ${getColor('cart')}`}>Cart</span>
                </Link>
                <Link href={"/"} className='flex-1 flex flex-col justify-center items-center' onClick={() => setActive('account')}>
                    <FaUser className={`w-5 h-5 cursor-pointer ${getColor('account')}`} />
                    <span className={`text-[8px] ${getColor('account')}`}>Account</span>
                </Link>
            </div>
        </div>
    )
}

export default NavMobile