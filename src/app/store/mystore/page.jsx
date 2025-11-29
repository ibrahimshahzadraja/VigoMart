"use client"
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import {useRouter} from "next/navigation"

function MyStore() {

    const [stores, setStores] = useState([]);

    const router = useRouter();

    async function getStores(){
        try {
            const response = await fetch('/api/store/getStores', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            console.log(data);
            if(data.success){
                setStores(data.data);
            } else{
                toast.error(data.message);
                setStores(["None"]);
            }
        } catch (error) {
            toast.error("Failed to fetch stores.");
            console.error(error);
        }
    }

    useEffect(() => {
        getStores();
    }, [])

    if(stores.length === 0 && stores[0] !== "None"){
        return (
            <p></p>
        )
    }

    return (
        <div className="p-6">
            <div className='flex justify-between items-center mb-6'>
                <h1 className="sm:text-3xl text-xl font-bold text-gray-800">My Stores</h1>
                <button className="bg-secondary text-white sm:px-4 px-2 py-1 rounded-md w-fit cursor-pointer my-4" onClick={() => router.push("/store/create")}>Create Store</button>
            </div>
            {stores.length === 0 ? (
                <p className="text-gray-500 my-4">You don't have any stores yet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {stores.map((store, index) => (
                        <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 overflow-hidden cursor-pointer" onClick={() => router.push(`/store/${store.storeId}`)}>
                            <div className="h-40 w-full overflow-hidden">
                                <img src={store.coverPicture} alt={store.storeName} className="w-full h-full object-cover"/>
                            </div>
                            <div className="p-4">
                                <h2 className="text-xl font-semibold text-gray-800">{store.storeName}</h2>
                                <p className="text-gray-500 mt-2">Total Items: {store.totalProducts}</p>
                                <p className="text-gray-500 mt-1">Revenue: Rs. {store.revenue}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyStore;
