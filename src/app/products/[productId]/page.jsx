"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify';
import { Star, DollarSign } from 'lucide-react';
import { GoPlus } from "react-icons/go";
import { LuMinus } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import { BsArrowRepeat } from "react-icons/bs";
import Product from '@/app/components/Product';
import Footer from '@/app/components/Footer';
import { IoCartOutline } from "react-icons/io5";
import Review from '@/app/components/Review';
import BargainPopup from '@/app/components/Bargain';

const page = () => {

    const {productId} = useParams();
    const router = useRouter();

    const [productDetails, setProductDetails] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [products, setProducts] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [isBargainOpen, setIsBargainOpen] = useState(false);

    async function getProductDetails(){
        const res = await fetch("/api/product/getById", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if(data.success){
            setProductDetails(data.data.productDetails);
            setProducts(data.data.similarProducts);
        } else{
            toast.error(data.message);
        }
    }

    async function getReviews(){
        const res = await fetch("/api/review/get", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if(data.success){
            setReviews(data.data);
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

    async function addToCart(){
        const res = await fetch("/api/cart/add", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ product_id: productId, quantity }),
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

    async function bargain(offer, qnt){
        const res = await fetch("/api/offer/make", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId, offer, quantity: qnt }),
        });
        const data = await res.json();
        if(data.success){
            toast.success(data.message);
        } else{
            toast.error(data.message);
        }
    }

    useEffect(() => {
        getProductDetails();
        getReviews();
    }, []);

    const Skeleton = ({ className }) => (
        <div className={`bg-gray-300 animate-pulse ${className}`} />
    );

    return (
        <>
            <div className='flex items-center gap-2 text-lg font-medium px-8 py-3 cursor-pointer w-fit' onClick={() => router.push("/products")}><FiArrowLeft />Back</div>
            <div className='flex items-start mt-6 sm:flex-row flex-col gap-10 sm:px-8 px-2'>
                <div className=''>
                    <div>
                        {productDetails ? (
                            <img src={productDetails?.images?.[0]} className='sm:max-w-[400px] w-[90vw] object-contain' alt="" />
                        ) : (
                            <Skeleton className='sm:max-w-[400px] w-[90vw] h-[400px] rounded-lg' />
                        )}
                    </div>
                    <div className="grid grid-cols-4 gap-4 mt-4 max-w-[400px]">
                        {productDetails ? (
                            productDetails.images.map((image, index) => (
                            index === 0 ? null : <img key={index} src={image} alt="" className="object-cover rounded-lg" />
                            ))
                        ) : (
                            Array(4).fill(0).map((_, index) => <Skeleton key={index} className="h-20 rounded-lg" />)
                        )}
                    </div>
                </div>
                <div className='flex flex-col gap-1 w-fit'>
                    {productDetails ? (<h2 className='font-medium sm:text-lg text-base truncate'>{productDetails.title}</h2>) : (<Skeleton className="h-6 w-64 mb-2 rounded" />)}
                    {productDetails ? (<div className='flex items-center gap-2'>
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
                    </div>) : (<Skeleton className="h-6 w-24 mb-2 rounded" />)}
                    {
                        productDetails ? (<>
                            <span className="text-secondary font-medium"><span className="text-sm">Rs.</span>{productDetails.price}</span>
                            <p className='sm:w-[40vw] w-full sm:max-h-[30vh] overflow-auto mt-4 sm:text-base text-sm'>{productDetails.description}</p>
                        </>) : (
                            <>
                                <Skeleton className="h-6 w-24 mb-2 rounded" />
                                <Skeleton className="h-24 w-full rounded" />
                            </>
                        )
                    }
                    <div className='flex items-center gap-4 my-6 w-full'>
                        <div className="flex items-stretch border border-gray-400 rounded overflow-hidden w-max">
                            <button className="sm:px-3 px-1 sm:py-[6px] py-0 bg-gray-100 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("decrement")}><LuMinus className="w-5 h-5" /></button>
                            <span className="w-16 text-center text-lg border-x border-gray-400 flex items-center justify-center sm:py-[6px] py-0 bg-gray-100">{quantity}</span>
                            <button className="sm:px-3 px-1 sm:py-[6px] py-0 bg-gray-100 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("increment")}><GoPlus className="w-5 h-5" /></button>
                        </div>
                        <button className='bg-secondary sm:px-8 px-3 sm:py-2 py-[2px] rounded-md text-white cursor-pointer flex items-center gap-1' onClick={addToCart}><IoCartOutline />Add to Cart</button>
                        <button className='bg-secondary sm:px-8 px-3 sm:py-2 py-[2px] rounded-md text-white cursor-pointer flex items-center gap-1' onClick={() => setIsBargainOpen(true)}><DollarSign />Offer Your Price</button>
                        <BargainPopup price={productDetails?.price} isOpen={isBargainOpen} onClose={() => setIsBargainOpen(false)} onSubmit={bargain} maxQuantity={productDetails?.quantity}  />
                        <button className='sm:p-[10px] p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-secondary hover:text-white transition-all'><FaRegHeart className='sm:w-5 w-4 sm:h-5 h-4' /></button>
                    </div>
                    <div className='flex items-center gap-3'>
                        <BsArrowRepeat className='w-8 h-8' />
                        <h2>Free 14 Days Easy Return</h2>
                    </div>
                </div>
            </div>
            <div className='px-8 mt-8'>
                <h2 className='sm:text-2xl my-4 text-xl font-bold text-gray-800'>Reviews</h2>
                {reviews.length <= 0 ? <p className="text-gray-500">No reviews yet.</p> : reviews.map((review, index) => (
                    <Review review={review} key={index} />
                ))}
            </div>
            <div className="flex items-center gap-2 mt-14 mb-7 px-8">
                <div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
                <span className="text-secondary font-semibold">Related Items</span>
            </div>
            <div className="grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8 mb-16">
                {products.slice(0, 4).map((item, index) => {
                    const p = item.product_row
                    return (<Product key={index} id={p.id} image={p.images[0]} title={p.title} price={p.price} sold={p.sold} stars={p.stars} reviewCount={p.reviewCount} inWishlist={item.inWishlist} />)
                })}
            </div>
            <Footer />
        </>
    )
}

export default page