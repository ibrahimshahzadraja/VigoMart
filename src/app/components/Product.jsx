"use client"
import React, {useState} from 'react'
import { FaStar } from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const Product = ({id, image, title, price, sold, stars, reviewCount, inWishlist}) => {
    const router = useRouter();

    const [liked, setLiked] = useState(inWishlist);

    const handleClick = () => {
        router.push(`/products/${id}`);
    }
    
    async function handleWishlist(){
        const response = await fetch('/api/wishlist/toggle', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId: id }),
        });
        const data = await response.json();
        if(!data.success){
            toast.error(data.message);
        }
    }

    return (
        <>
            <div className="sm:w-40 w-34 relative rounded-md overflow-hidden cursor-pointer bg-white" onClick={handleClick}>
                <img src={image} alt="" className="w-full object-contain transition-all hover:scale-110 duration-300" />
                <div className='bg-white rounded-full w-7 h-7 absolute top-1 right-1 flex justify-center items-center'>
                    <span onClick={(e) => {setLiked(!liked); handleWishlist(); e.stopPropagation();}}>
                        {liked ? <FaHeart className='p-1 w-6 h-6 font-bold cursor-pointer fill-red-600 text-secondary' /> :  <FaRegHeart className='text-black p-1 w-6 h-6 font-bold cursor-pointer' />}
                    </span>
                </div>
                <div className="flex flex-col gap-1 mt-1 px-1 py-2">
                    <h2 className="font-medium sm:text-sm text-xs truncate">{title}</h2>
                    <span className="text-secondary font-medium"><span className="text-sm">Rs.</span>{price}</span>
                    <div className="flex justify-start items-center gap-4 text-slate-500">
                        <div className="flex justify-start items-center gap-1">
                            <FaStar className="text-yellow-400" />
                            <span>{stars} ({reviewCount})</span>
                        </div>
                        <div className='w-[1px] h-[13px] bg-slate-200'></div>
                        <span>{sold} sold</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product