"use client"
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

function StaffOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [statusUpdates, setStatusUpdates] = useState({}); // to track status per order

    const statusOptions = [
        "pending", "placed", "processing", "dispatched", 
        "on_the_way", "out_for_delivery", "delivered", 
        "cancelled", "returned", "failed"
    ];

    // Fetch assigned orders
    async function getAssignedOrders() {
        try {
            const res = await fetch("/api/order/getAssignedOrders", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();
            console.log(data)
            if (data.success) {
                setOrders(data.data);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to fetch assigned orders");
        }
    }

    // Update status for an order
    async function updateStatus(orderId) {
        const status = statusUpdates[orderId];
        if (!status) {
            toast.error("Please select a status");
            return;
        }

        try {
            const res = await fetch("/api/order/updateStatus", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId, status }),
            });
            const data = await res.json();

            if (data.success) {
                toast.success(data.message);
                // Update the local order status to reflect change
                setOrders(prev =>
                    prev.map(order =>
                        order.id === orderId ? { ...order, status } : order
                    )
                );
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to update status");
        }
    }

    useEffect(() => {
        getAssignedOrders();
    }, []);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Assigned Orders</h1>

            {orders.length === 0 ? (
                <p className="text-gray-500">No assigned orders yet.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order, index) => {
                        if(order.status === "delivered") return;
                        return(
                        <div
                            key={index}
                            className="border rounded-lg p-4 flex flex-col md:flex-row md:justify-between items-start md:items-center shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center space-x-4">
                                <img
                                    src={order.product.images[0]}
                                    alt={order.product.title}
                                    className="w-24 h-24 object-cover rounded"
                                />
                                <div>
                                    <h2 className="font-semibold">{order.product.title}</h2>
                                    <p className="text-gray-500 text-sm">
                                        Store: {order.store.name}
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        Quantity: {order.quantity}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0 flex flex-col md:items-end space-y-2">
                                <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
                                <p
                                    className={`px-2 py-1 rounded-full text-sm ${
                                        order.paid
                                            ? "bg-green-200 text-green-800"
                                            : "bg-red-200 text-red-800"
                                    }`}
                                >
                                    {order.paid ? "Paid" : "Unpaid"}
                                </p>

                                <div className="flex items-center space-x-2">
                                    <select
                                        value={statusUpdates[order.id] || order.status}
                                        onChange={(e) =>
                                            setStatusUpdates(prev => ({
                                                ...prev,
                                                [order.id]: e.target.value
                                            }))
                                        }
                                        className="border rounded px-2 py-1 text-sm"
                                    >
                                        {statusOptions.map((status) => (
                                            <option key={status} value={status}>
                                                {status.replace(/_/g, " ").toUpperCase()}
                                            </option>
                                        ))}
                                    </select>
                                    <button
                                        onClick={() => updateStatus(order.id)}
                                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                                    >
                                        Update
                                    </button>
                                </div>

                                <p className="text-gray-600 text-sm mt-1">
                                    Current Status: {order.status.replace(/_/g, " ").toUpperCase()}
                                </p>
                            </div>
                        </div>
                    )})}
                </div>
            )}
        </div>
    );
}

export default StaffOrdersPage;
