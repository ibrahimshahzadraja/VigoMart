"use client"
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import { IoCheckmarkCircle, IoCloseCircle } from "react-icons/io5";

export default function OfferPage() {
  const { storeId } = useParams();
  const [offers, setOffers] = useState([]);

  async function getOffers() {
    const response = await fetch("/api/offer/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeId }),
    });
    const result = await response.json();
    console.log(result.data)
    if (result.success) {
      setOffers(result.data);
    } else {
      toast.error(result.message);
    }
  }

  async function acceptOffer(productId, userId) {
    const response = await fetch("/api/offer/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, userId }),
    });
    const result = await response.json();
    if (result.success) {
      toast.success("Offer accepted!");
      setOffers((prev) => prev.filter(o => o.product.id !== productId || o.users.id !== userId));
    } else {
      toast.error(result.message);
    }
  }

  async function rejectOffer(productId, userId) {
    const response = await fetch("/api/offer/reject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, userId }),
    });
    const result = await response.json();
    if (result.success) {
      toast.success("Offer rejected!");
      setOffers((prev) => prev.filter(o => o.product.id !== productId || o.users.id !== userId));
    } else {
      toast.error(result.message);
    }
  }

  useEffect(() => {
    getOffers();
  }, []);

  if (!offers.length) {
    return <p className="text-gray-500 text-center mt-20">No offers available.</p>;
  }

  return (
    <div className="px-6 py-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Incoming Offers</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {offers.map((offer) => (
          <div key={offer.id} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition">
            <img src={offer.product.images[0]} alt={offer.product.title} className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg" />
            <div className="flex-1 flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-gray-800">{offer.product.title}</h2>
              <p className="text-gray-500">Offered Price: <span className="font-medium text-secondary">Rs.{offer.offer}</span></p>
              <p className="text-gray-400 text-sm">Offered Quantity: <span className="font-medium text-secondary">{offer.quantity}</span></p>
              <p className="text-gray-400 text-sm">Buyer ID: {offer.users.id}</p>
            </div>
            <div className="flex gap-2 mt-2 md:mt-0">
              <button onClick={() => acceptOffer(offer.product.id, offer.users.id)} className="flex items-center cursor-pointer gap-1 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"><IoCheckmarkCircle size={20} /> Accept</button>
              <button onClick={() => rejectOffer(offer.product.id, offer.users.id)} className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer transition"><IoCloseCircle size={20} /> Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}