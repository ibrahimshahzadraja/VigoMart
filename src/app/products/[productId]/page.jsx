"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify';
import { Star } from 'lucide-react';
import { GoPlus } from "react-icons/go";
import { LuMinus } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";

const page = () => {

    const {productId} = useParams();
    const router = useRouter();

    const [productDetails, setProductDetails] = useState({});
    const [quantity, setQuantity] = useState(1);

    async function getProductDetails() {
        const res = await fetch("/api/product/getById", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if(data.success){
            setProductDetails(data.data[0]);
        } else{
            toast.error(data.message);
        }
    }

    async function updateQuantity(action) {
        if(action === 'increment' && productDetails.quantity > quantity && quantity < 10){
            setQuantity(prev => prev + 1);
        }
        else if(action === 'decrement' && quantity > 1){
            setQuantity(prev => prev - 1);
        }
    }

    useEffect(() => {
        getProductDetails();
    }, []);

    return (
        <>
            <div className='flex items-center gap-2 text-lg font-medium px-6 py-3 cursor-pointer' onClick={() => router.push("/products")}><FiArrowLeft />Back</div>
            <div className='flex gap-8 items-center justify-center py-6'>
                <div className={`grid grid-rows-${productDetails ? productDetails.images?.length - 1 : 4} gap-4 p-4`}>
                    {productDetails?.images?.map((image, index) => (
                        index == 0 ? null : (
                        <div key={index} className='w-40 h-40'>
                            <img src={image} alt={`Product Image ${index + 1}`} className="w-full h-full object-cover rounded-lg" />
                        </div>
                    )))}
                </div>
                <div className='w-[30vw] h-full'>
                    <img src={productDetails?.images?.[0]} className='w-full h-full' alt="" />
                </div>
                <div className='flex flex-col gap-1'>
                    <h2 className='font-medium text-lg truncate'>{productDetails.title}</h2>
                    <div className='flex items-center gap-2'>
                        {<div className="flex">
                            {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${
                                i < Math.round(productDetails.stars / productDetails.reviewCount)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "fill-gray-300 text-gray-300"
                                }`}
                            />
                            ))}
                        </div>}
                        <span className='text-gray-500'>({productDetails.reviewCount} Reviews)</span>
                        <div className='w-[2px] h-[16px] bg-gray-300'></div>
                        {productDetails.quantity > 0 && <span className='text-green-400'>In Stock</span>}
                        {productDetails.quantity <= 0 && <span className='text-red-500'>Out of Stock</span>}
                    </div>
                    <span className="text-secondary font-medium"><span className="text-sm">Rs.</span>{productDetails.price}</span>
                    <p className='w-[40vw] h-[30vh] overflow-auto mt-4'>{productDetails.description}</p>
                    <div className='mt-8 bg-gray-300 h-[2px] w-full'></div>
                    <div className='flex items-center gap-4 my-6 w-full'>
                        <div className="flex items-stretch border border-gray-400 rounded overflow-hidden w-max">
                            <button className="px-3 py-[6px] bg-gray-100 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("decrement")}><LuMinus className="w-5 h-5" /></button>
                            <span className="w-16 text-center text-lg border-x border-gray-400 flex items-center justify-center py-[6px] bg-gray-100">{quantity}</span>
                            <button className="px-3 py-[6px] bg-gray-100 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("increment")}><GoPlus className="w-5 h-5" /></button>
                        </div>
                        <button className='bg-secondary px-8 py-2 rounded-md text-white cursor-pointer'>Buy Now</button>
                        <button className='p-[10px] border border-gray-300 rounded-md cursor-pointer hover:bg-secondary hover:text-white transition-all'><FaRegHeart className='w-5 h-5' /></button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default page