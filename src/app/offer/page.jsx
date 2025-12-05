"use client"
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { CiShop } from 'react-icons/ci';
import { FaAngleRight } from 'react-icons/fa';
import { IoCheckmarkCircle, IoCloseCircle } from 'react-icons/io5';
import { FaBoxOpen } from "react-icons/fa";
import { IoTime } from "react-icons/io5";

function OffersPage() {
    const [offers, setOffers] = useState([]);
    const router = useRouter();

    async function getOffers() {
        try {
            const res = await fetch("/api/offer/getOffers", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();

            if (data.success) {setOffers(data.data)}
            else toast.error(data.message);
        } catch (err) {
            toast.error("Failed to fetch offers");
        }
    }

    async function placeOrder(offerId, productId, storeId, quantity) {
        try {
            const res = await fetch("/api/order/bargainOrder", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId, storeId, quantity }),
            });
            const data = await res.json();

            if (data.success){
                setOffers(prev => prev.filter(offer => offer.id !== offerId));
                toast.success("Order placed successfully");
                router.push(`/order/${data.data.id}`)
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to place order");
        }
    }

    useEffect(() => {
        getOffers();
    }, []);

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">My Offers</h1>

            {offers.length === 0 ? (
                <p className="text-gray-500">You haven’t placed any offers yet.</p>
            ) : (
                <div className="flex flex-col gap-6">
                    {offers.map((offer, index) => (
                    <div className='flex justify-between items-start my-4' key={index}>
                        <div className='flex items-center gap-4'>
                            <img src={offer.product.images[0]} className='w-20 h-20 object-contain' alt="" />
                            <div>
                                <span className='font-medium cursor-pointer flex gap-1 items-center' onClick={() => router.push(`/store/${offer.store.id}`)}><CiShop />{offer.store.name}<FaAngleRight className='mx-2' /></span>
                                <h2>{offer.product.title}</h2>
                                <div className='flex gap-8'>
                                    <span className='text-secondary'>Rs. {offer.offer}</span>
                                    <span className='text-gray-500'>Quantity: {offer.quantity}</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-between gap-16'>
                            <div className='flex flex-col justify-center items-center gap-3'>
                                <div className='flex items-center gap-8'>
                                    {offer.isAccepted && <div className='flex items-center gap-8'>
                                            <span className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded"><IoCheckmarkCircle size={20} /> Accepted</span>
                                            <button onClick={() => placeOrder(offer.id, offer.product.id, offer.store.id, offer.quantity)} className='bg-secondary px-3 py-1 rounded cursor-pointer text-white flex items-center gap-2'><FaBoxOpen />Place Order</button>
                                        </div>}
                                    {offer.isAccepted === false && <div>
                                            <span className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded"><IoCloseCircle size={20} /> Rejected</span>
                                        </div>}
                                    {offer.isAccepted === null && <div>
                                            <span className="flex items-center gap-1 bg-blue-500 text-white px-3 py-1 rounded"><IoTime size={20} /> Pending</span>
                                        </div>}
                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default OffersPage;