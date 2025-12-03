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
    const [cartItems, setCartItems] = React.useState(0);
    const [user, setUser] = React.useState();

    const router = useRouter();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      router.push(`/products?q=${encodeURIComponent(search)}`);
    }
  };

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
            setUser(data.data)
            setIsLoggedIn(true);
        } else{
            localStorage.removeItem('user');
            setIsLoggedIn(false);
        }
    }

    useEffect(() => {
        async function updateNavbar(){
            localStorage.getItem('user') ? setIsLoggedIn(true) : setIsLoggedIn(false);
            localStorage.getItem('cartItemCount') ? setCartItems(Number(localStorage.getItem('cartItemCount'))) : setCartItems(0);
        }
        
        async function updateUser(){
            await getUser(); 
        }

        updateUser();
        updateNavbar();
         
        window.addEventListener("updateNavbar", updateNavbar);
        window.addEventListener("updateUser", updateUser);
        
        return () => {
            window.removeEventListener("updateNavbar", updateNavbar);
            window.removeEventListener("updateUser", updateUser);
        }
    }, [])

    return (
        <>
            <nav className='flex justify-between items-center py-5 bg-white sm:px-10 px-5 border-b border-gray-300 sticky top-0 z-10'>
                <h1 className='text-xl font-bold'>VigoMart</h1>
                <div className='gap-5 lg:gap-10 md:flex hidden'>
                    <Link href={"/"} className='cursor-pointer'>Home</Link>
                    <Link href={user?.role === "admin" ? "/admin" : user?.role === "staff" ? "/order/update-status" : ""} className='cursor-pointer'>Dashboard</Link>
                    <Link href={"/order/history"} className='cursor-pointer'>Orders</Link>
                    <Link href={ isLoggedIn ? "/store/mystore" : "/auth?auth_type=signup"} className='cursor-pointer'>{isLoggedIn ? "My Store" : "Sign Up"}</Link>
                </div>
                <div className='flex justify-center items-center gap-3'>
                    <div className='relative'>
                        <input type="text" placeholder='Search products' value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={handleKeyDown} className='bg-gray-100 sm:w-[243px] w-[45vw] max-w-[243px] py-1 pl-3 pr-9 rounded-sm outline-none md:text-base sm:text-sm text-xs' />
                        <FiSearch className='absolute right-3 top-1/2 -translate-y-1/2' />
                    </div>
                    <FaRegHeart className='h-4 cursor-pointer sm:block hidden' onClick={() => router.push("/wishlist")} />
                    <div className='relative sm:block hidden'>
                        <IoCartOutline className='w-6 h-6 cursor-pointer' onClick={() => router.push("/cart")} />
                        <p className='absolute -top-2 -right-2 bg-secondary rounded-full text-white w-4 h-4 flex items-center justify-center text-sm'>{cartItems}</p>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar
