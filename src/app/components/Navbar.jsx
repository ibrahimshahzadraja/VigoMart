"use client"
import React, {useEffect} from 'react'
import Link from 'next/link'
import { FiSearch } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { useRouter } from 'next/navigation';

const Navbar = () => {

    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [search, setSearch] = React.useState("");

    const router = useRouter();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      router.push(`/products?q=${encodeURIComponent(search)}`);
    }
  };

    useEffect(() => {
        async function getUser(){
            const res = await fetch('/api/users/getUser', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
            })
            const data = await res.json();
            if(data.success){
                localStorage.setItem('user', JSON.stringify(data.data));
                setIsLoggedIn(true);
            }
        }
        localStorage.getItem('user') ? setIsLoggedIn(true) : setIsLoggedIn(false);
        getUser();
    }, [])

    return (
        <>
            <nav className='flex justify-between items-center py-5 bg-white sm:px-10 px-5 border-b border-gray-300 sticky top-0 z-10'>
                <h1 className='text-xl font-bold'>VigoMart</h1>
                <div className='gap-5 lg:gap-10 md:flex hidden'>
                    <Link href={"/"} className='cursor-pointer'>Home</Link>
                    <Link href={"/"} className='cursor-pointer'>Contact</Link>
                    <Link href={"/"} className='cursor-pointer'>About</Link>
                    <Link href={ isLoggedIn ? "/store/create" : "/auth?auth_type=signup"} className='cursor-pointer'>{isLoggedIn ? "Sell Products" : "Sign Up"}</Link>
                </div>
                <div className='flex justify-center items-center gap-3'>
                    <div className='relative'>
                        <input type="text" placeholder='Search products' value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={handleKeyDown} className='bg-gray-100 sm:w-[243px] w-[45vw] max-w-[243px] py-1 pl-3 pr-9 rounded-sm outline-none md:text-base sm:text-sm text-xs' />
                        <FiSearch className='absolute right-3 top-1/2 -translate-y-1/2' />
                    </div>
                    <FaRegHeart className='h-4 cursor-pointer sm:block hidden' />
                    <IoCartOutline className='w-6 h-6 cursor-pointer sm:block hidden' onClick={() => router.push("/cart")} />
                </div>
            </nav>
        </>
    )
}

export default Navbar
