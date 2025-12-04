"use client"
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { Star } from 'lucide-react';

function page() {
    const [orderDetails, setOrderDetails] = useState();
    const [reviewText, setReviewText] = useState("");
    const [stars, setStars] = useState(0);

    const { orderId } = useParams();

    async function getOrderDetails() {
        if(!orderId) return;
        const res = await fetch("/api/order/getById", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId })
        });
        const data = await res.json();
        if(data.success){
            setOrderDetails(data.data);
        } else{
            toast.error(data.message);
        }
    }

    async function reviewProduct() {
        if(stars === 0 || reviewText.trim() === ""){
            toast.error("Please give a rating and write a review");
            return;
        }
        const res = await fetch("/api/review/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: orderDetails.product.id, reviewText, stars })
        });
        const data = await res.json();
        console.log(data.data)
        if(data.success){
            toast.success("Review submitted successfully");
        } else{
            toast.error(data.message);
        }
    }

    useEffect(() => {
        getOrderDetails();
    }, []);

    if(!orderDetails) return <p className="text-center py-10">Loading...</p>

    return (
        <div className="max-w-3xl mx-auto p-5 bg-white shadow rounded mt-10">
            <h1 className="text-2xl font-bold mb-5">Review Product</h1>
            <div className="flex items-center gap-5 mb-6">
                <img src={orderDetails.product.images[0]} alt={orderDetails.product.name} className="w-24 h-24 object-cover rounded-lg border"/>
                <div>
                    <h2 className="text-xl font-semibold">{orderDetails.product.title}</h2>
                    <p className="text-secondary">${orderDetails.product.price}</p>
                </div>
            </div>
            <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-6 h-6 cursor-pointer transition ${i <= stars ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} onClick={() => setStars(i)}/>
                ))}
                <span className="ml-3 text-gray-600">{stars} / 5</span>
            </div>
            <textarea className="w-full border rounded p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-secondary" rows={5} placeholder="Write your review..." value={reviewText} onChange={(e) => setReviewText(e.target.value)} />
            <button className="bg-secondary text-white px-5 py-2 rounded transition cursor-pointer" onClick={reviewProduct}>Submit Review</button>
        </div>
    )
}

export default page