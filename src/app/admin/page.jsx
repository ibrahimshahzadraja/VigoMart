"use client"
import React, { useEffect, useState } from 'react'
import Chart from "@/app/components/Chart"
import { Package, DollarSign, User, Store } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {toast} from "react-toastify"

function page() {
    const router = useRouter();

    const [data, setData] = useState();

    async function getData() {
        try {
            const res = await fetch("/api/users/getData", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();
            if (data.success) setData(data.data);
            else toast.error(data.message);
        } catch (err) {
            toast.error("Failed to fetch data");
        }
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <div className='p-6'>
            <div className='grid md:grid-cols-4 grid-cols-2 place-items-center gap-4'>
                <div onClick={() => router.push("/admin/update-role")} className='flex flex-col gap-4 rounded-xl cursor-pointer border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">New Users</p>
                    <p className="text-gray-900">{data?.users | 0}</p>
                </div>
                <div onClick={() => router.push("/admin/verify-stores")} className='flex flex-col gap-4 rounded-xl cursor-pointer border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Store className="w-6 h-6 text-green-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">New Stores</p>
                    <p className="text-gray-900">{data?.stores | 0}</p>
                </div>
                <div onClick={() => router.push("/order/assign")} className='flex flex-col gap-4 rounded-xl cursor-pointer border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-purple-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Total Orders Placed</p>
                    <p className="text-gray-900">{data?.orders | 0}</p>
                </div>
                <div className='flex flex-col gap-4 rounded-xl cursor-pointer border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-yellow-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Today's Revenue</p>
                    <p className="text-gray-900">Rs. {data?.revenue | 0}</p>
                </div>
            </div>
            <div style={{ width: "600px", margin: "0 auto" }}>
                {data && <Chart dates={data.dates} sales={data.sales} />}
            </div>
        </div>
    )
}

export default page
