import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

const Product = ({image, title, price, sold, stars, reviewCount}) => {
  return (
    <>
        <div className="sm:w-[200px] w-[150px] relative rounded-md overflow-hidden cursor-pointer">
            <img src={image} alt="" className="w-full sm:h-[150px] h-[120px] object-center" />
            <div className='bg-white rounded-full w-7 h-7 absolute top-1 right-1 flex justify-center items-center'>
                <FaRegHeart className="text-black  p-1 w-6 h-6 font-bold cursor-pointer" />
            </div>
            <div className="flex flex-col gap-1 mt-1">
                <h2 className="font-medium sm:text-sm text-xs truncate">{title}</h2>
                <span className="text-secondary font-medium"><span className="text-sm">Rs.</span>{price}</span>
                <div className="flex justify-start gap-4 text-slate-500">
                    <div className="flex justify-start items-center gap-1">
                        <FaStar className="text-yellow-400" />
                        <span className="border-r pr-4 border-gray-300">{stars} ({reviewCount})</span>
                    </div>
                    <span>{sold} sold</span>
                </div>
            </div>
        </div>
    </>
  )
}

export default Product