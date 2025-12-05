"use client"
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { CiShop } from "react-icons/ci";
import { FaAngleRight } from "react-icons/fa";
import { useRouter } from 'next/navigation';
import { BiSolidOffer } from "react-icons/bi";

function Page() {
    const [orders, setOrders] = useState([]);
    const router = useRouter();

    async function getOrderHistory() {
        try {
            const res = await fetch("/api/order/myOrders", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const data = await res.json();

            if (data.success) {
                setOrders(data.data);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to fetch orders");
        }
    }

    useEffect(() => {
        getOrderHistory();
    }, []);

    const statusColors = {
        pending: "bg-gray-300 text-gray-800",
        placed: "bg-blue-200 text-blue-800",
        processing: "bg-yellow-200 text-yellow-800",
        dispatched: "bg-indigo-200 text-indigo-800",
        on_the_way: "bg-purple-200 text-purple-800",
        out_for_delivery: "bg-orange-200 text-orange-800",
        delivered: "bg-green-200 text-green-800",
        cancelled: "bg-red-200 text-red-800",
        returned: "bg-pink-200 text-pink-800",
        failed: "bg-red-400 text-white"
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className='flex gap-4 items-center justify-between'>
                <h1 className="text-2xl font-bold mb-6">Order History</h1>
                <button onClick={() => router.push("/offer")} className='px-3 py-1 rounded-md bg-secondary text-white cursor-pointer flex gap-2 items-center'><BiSolidOffer />My Offers</button>
            </div>

            {orders.length === 0 ? (
                <p className="text-gray-500">You have no orders yet.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order, index) => (
                        <div key={index} className="border rounded-lg p-4 flex flex-col md:flex-row md:justify-between items-start md:items-center shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center space-x-4">
                                <img src={order.product.images[0]} alt={order.product.title} className="w-24 h-24 object-cover rounded"/>
                                <div>
                                    <span className='font-medium cursor-pointer flex gap-1 items-center' onClick={() => router.push(`/store/${order.store.id}`)}><CiShop />{order.store.name}<FaAngleRight className='mx-2' /></span>
                                    <h2>{order.product.title}</h2>
                                    <span className='text-secondary'>Rs. {order.product.price}</span>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0 flex flex-col md:items-end space-y-2">
                                <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
                                <p className={`px-2 py-1 rounded-full text-sm ${order.paid ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                                    {order.paid ? "Paid" : "Unpaid"}
                                </p>
                                <p className={`px-2 py-1 rounded-full text-sm ${statusColors[order.status]}`}>
                                    {order.status.replace(/_/g, " ").toUpperCase()}
                                </p>
                                {order.paid && <button onClick={() => router.push(`/order/${order.id}/review`)} className="bg-secondary px-3 py-1 rounded-md text-white cursor-pointer">Write a Review</button>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Page;