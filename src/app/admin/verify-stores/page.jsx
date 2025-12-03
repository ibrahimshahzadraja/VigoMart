"use client"
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

function VerifyStoresPage() {
    const [stores, setStores] = useState([]);

    async function getStores() {
        try {
            const res = await fetch("/api/store/getUnverifiedStores", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const data = await res.json();
            if (data.success) setStores(data.data);
            else toast.error(data.message);
        } catch (err) {
            toast.error("Failed to fetch stores");
        }
    }

    async function verifyStore(storeId) {
        try {
            const res = await fetch("/api/store/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ storeId }),
            });
            const data = await res.json();
            if (data.success) {
                toast.success("Store verified successfully");
                setStores(prev => prev.filter(store => store.id !== storeId));
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Failed to verify store");
        }
    }

    useEffect(() => {
        getStores();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Verify New Stores</h1>

            {stores.length === 0 ? (
                <p className="text-gray-500">No unverified stores found.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {stores.map(store => (
                        <div key={store.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                            <div className="h-40 w-full overflow-hidden">
                                <img src={store.coverPicture || '/placeholder.jpg'} alt={store.name} className="w-full h-full object-cover"/>
                            </div>
                            <div className="p-6 flex flex-col justify-between">
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-800">{store.name}</h2>
                                    <p className="text-gray-500 text-sm">Username: {store.users.username}</p>
                                    <p className="text-gray-500 text-sm">Email: {store.users.email}</p>
                                </div>

                                <button onClick={() => verifyStore(store.id)} className="bg-secondary text-white font-semibold cursor-pointer py-1 mt-4 rounded-lg transition">Verify</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default VerifyStoresPage;