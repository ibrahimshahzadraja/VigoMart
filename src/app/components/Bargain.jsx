"use client"
import React, { useState } from "react";
import { toast } from "react-toastify";
import { IoClose } from "react-icons/io5";

export default function BargainPopup({ price, isOpen, onClose, onSubmit, maxQuantity }) {
  const [offer, setOffer] = useState("");
  const [quantity, setQuantity] = useState("");

  const minOffer = (price * 0.9).toFixed(2);

  const handleSubmit = () => {
    const numericOffer = parseFloat(offer);
    const numericQuantity = parseInt(quantity);
    if (isNaN(numericOffer)) {
      toast.error("Please enter a valid number");
      return;
    }
    if (numericOffer < minOffer) {
      toast.error(`Offer must be at least 90% of the price: Rs.${minOffer}`);
      return;
    }
    if(numericQuantity < 1 || numericQuantity > 10 || numericQuantity > maxQuantity){
      toast.error("Invalid quantity");
      return;
    }
    onSubmit(numericOffer, numericQuantity);
    onClose();
    setOffer("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#a2a2a2bd] flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
        >
          <IoClose size={24} />
        </button>
        <h2 className="text-xl font-semibold mb-4">Make an Offer</h2>
        <p className="mb-2">Original Price: <span className="font-medium">Rs.{price}</span></p>
        <p className="mb-4 text-gray-500 text-sm">You can offer a minimum of Rs.{minOffer}</p>
        <div className="flex gap-2">
          <input type="number" className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-secondary" placeholder={`Enter your offer (>= Rs.${minOffer})`} value={offer} onChange={(e) => setOffer(e.target.value)} min={minOffer}/>
          <input type="number" className="w-36 border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-secondary" placeholder="Quantity" min={1} max={maxQuantity > 10 ? 10 : maxQuantity} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
        <button
          onClick={handleSubmit}
          className="w-full bg-secondary text-white py-2 rounded hover:bg-secondary/90 transition cursor-pointer"
        >
          Submit Offer
        </button>
      </div>
    </div>
  );
}