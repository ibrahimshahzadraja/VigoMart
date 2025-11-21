import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { useRouter } from 'next/navigation';

const Product = ({id, image, title, price, sold, stars, reviewCount}) => {
    const router = useRouter();

    const handleClick = () => {
        router.push(`/products/${id}`);
    }

    return (
        <>
            <div className="sm:w-[160px] w-[135px] relative rounded-md overflow-hidden cursor-pointer bg-white" onClick={handleClick}>
                <img src={image} alt="" className="w-full sm:h-[150px] h-[120px] object-contain" />
                <div className='bg-white rounded-full w-7 h-7 absolute top-1 right-1 flex justify-center items-center'>
                    <FaRegHeart className="text-black  p-1 w-6 h-6 font-bold cursor-pointer" />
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