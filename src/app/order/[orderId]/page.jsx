"use client"
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

function OrderPlacedPage() {
    const [order, setOrder] = useState(null);
    const router = useRouter();

    const {orderId} = useParams();

    async function fetchOrder() {
        try {
            const res = await fetch("/api/order/getById", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({orderId})
            });
            const data = await res.json();

            console.log(data)
            if (data.success) {
                setOrder(data.data);
            } else {
                toast.error(data.message);
                router.push("/");
            }
        } catch (err) {
            toast.error("Failed to fetch order");
            router.push("/");
        }
    }

    useEffect(() => {
        fetchOrder();
    }, [orderId, router]);

    if (!order) {
        return <p className="text-center mt-10">Loading order details...</p>;
    }

    return (
        <div className="p-6 max-w-3xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Placed Successfully!</h1>
            <p className="text-gray-700 mb-6">Your order has been placed and is now pending.</p>

            <div className="border rounded-lg p-4 shadow-sm text-left space-y-3">
                <div className="flex items-center space-x-4">
                    <img src={order.product.images[0]} alt={order.product.title} className="w-24 h-24 object-cover rounded" />
                    <div>
                        <h2 className="font-semibold text-lg">{order.product.title}</h2>
                        <p className="text-gray-500 text-sm">Store: {order.store.name}</p>
                        <p className="text-gray-500 text-sm">Quantity: {order.quantity}</p>
                    </div>
                </div>

                <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
                <p className="px-2 py-1 rounded-full text-sm bg-gray-300 text-gray-800 inline-block">Status: PENDING</p>
            </div>

            <button className="mt-6 px-6 py-2 bg-secondary cursor-pointer text-white rounded" onClick={() => router.push("/order/history")}>View My Orders</button>
        </div>
    );
}

export default OrderPlacedPage;