"use client"
import React, { useState, useEffect } from 'react'
import { toast } from 'react-toastify';

function page() {
    const [orders, setOrders] = useState([]);
    const [staff, setStaff] = useState([]);
    const [selectedStaff, setSelectedStaff] = useState({});
    
    useEffect(() => {
        getPendingOrders();
        getStaff();
    }, []);

    async function getPendingOrders(){
        const res = await fetch("/api/order/getPendingOrders", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await res.json();
        if(data.success){
            setOrders(data.data);
        } else{
            toast.error(data.message);
        }
    }

    async function getStaff(){
        const res = await fetch("/api/users/getStaff", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        if(data.success){
            setStaff(data.data);
        } else{
            toast.error(data.message);
        }
    }

    async function assignOrder(orderId){
        if(!selectedStaff[orderId]){
            toast.error("Please select a staff member");
            return;
        }

        const res = await fetch("/api/order/assignOrder", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: selectedStaff[orderId],
                orderId
            })
        });
        const data = await res.json();
        if(data.success){
            toast.success("Order assigned successfully");
            getPendingOrders();
        } else{
            toast.error(data.message);
        }
    }

    return (
        <div className="p-5 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold mb-5">Admin Order Management</h1>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg shadow-md">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="text-left px-4 py-2">Order ID</th>
                            <th className="text-left px-4 py-2">Customer</th>
                            <th className="text-left px-4 py-2">Total</th>
                            <th className="text-left px-4 py-2">Assign Staff</th>
                            <th className="px-4 py-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-4 text-gray-500">
                                    No pending orders
                                </td>
                            </tr>
                        )}
                        {orders.map(order => (
                            <tr key={order.id} className="border-b hover:bg-gray-50 transition">
                                <td className="px-4 py-2">{order.id}</td>
                                <td className="px-4 py-2">{order.customerName}</td>
                                <td className="px-4 py-2">${order.total}</td>
                                <td className="px-4 py-2">
                                    <select className="border rounded px-2 py-1 w-full" value={selectedStaff[order.id] || ""}
                                        onChange={(e) =>
                                            setSelectedStaff(prev => ({
                                                ...prev,
                                                [order.id]: e.target.value
                                            }))
                                        }>
                                        <option value="">Select Staff</option>
                                        {staff.map(s => (
                                            <option key={s.id} value={s.id}>{s.username}</option>
                                        ))}
                                    </select>
                                </td>
                                <td className="px-4 py-2 text-center">
                                    <button className="bg-secondary text-white px-3 py-1 rounded" onClick={() => assignOrder(order.id)}>Assign</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default page