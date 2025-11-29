"use client"
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { IoCartOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

function Wishlist() {

    const [wishlist, setWishlist] = useState([]);

    async function getWishlistItems(){
        const res = await fetch("/api/wishlist/get", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await res.json();
        if(data.success){
            console.log(data.data);
            setWishlist(data.data);
        } else{
            toast.error(data.message);
        }
    }

    async function addToCart(productId){
        const res = await fetch("/api/cart/add", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ product_id: productId, quantity: 1 }),
        });
        const data = await res.json();
        if(data.success){
            if(!data.data.isUpdated){
                localStorage.setItem('cartItemCount', parseInt(localStorage.getItem('cartItemCount') || '0') + 1);
                window.dispatchEvent(new Event("updateNavbar"));
            }
            toast.success(data.message);
        } else{
            toast.error(data.message);
        }
    }

    async function removeFromWishlist(productId){
        const res = await fetch("/api/wishlist/toggle", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if(data.success){
            toast.success(data.message);
            setWishlist(prevWishlist => prevWishlist.filter(item => item.product.id !== productId));
        } else{
            toast.error(data.message);
        }
    }

    useEffect(() => {
        getWishlistItems();
    }, []);

    return (
        <div className='p-6'>
            <h1 className="sm:text-3xl text-xl font-bold text-gray-800">Wishlist</h1>
            <div className='grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8'>
                {wishlist.map((item, index) => (
                    <div className='rounded-md overflow-hidden relative bg-white' key={index}>
                        <div className='absolute top-1 right-1 bg-white p-2 z-10 rounded-full cursor-pointer' onClick={() => removeFromWishlist(item.product.id)}>
                            <RxCross2 />
                        </div>
                        <img src={item.product.images[0]} alt="" className='w-48 h-48 transition-all hover:scale-110 duration-300' />
                        <div className='px-4 pb-4 flex flex-col gap-1'>
                            <h2 className='font-medium mt-2 truncate w-40'>{item.product.title}</h2>
                            <p className='text-gray-600 mt-1'>${item.product.price}</p>
                            <button onClick={() => addToCart(item.product.id)} className={`flex items-center justify-center gap-1 text-white ${item.product.quantity > 0 ? "bg-secondary" : "bg-[#a42424]"} cursor-pointer px-2 py-1 rounded-sm w-full`} disabled={item.product.quantity <= 0}><IoCartOutline />{item.product.quantity > 0 ? "Add To Cart" : "Out Of Stock"}</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Wishlist
