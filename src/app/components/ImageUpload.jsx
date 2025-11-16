"use client"
import React, { useState } from "react";
import { LuImagePlus } from "react-icons/lu";

function ImageUpload({images, setImages}) {

    const handleFiles = (event) => {
        const files = Array.from(event.target.files);
        const newImages = [...images, ...files].slice(0, 7);
        setImages(newImages);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        const files = Array.from(event.dataTransfer.files);
        const newImages = [...images, ...files].slice(0, 7);
        setImages(newImages);
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

  return (
    <div className="mx-auto bg-white p-6 rounded-lg border border-gray-300 w-[90vw] max-w-[800]">
      <p className="mb-6 font-medium">Product Images</p>
      <div onDrop={handleDrop} onDragOver={handleDragOver} className="border-2 border-dashed border-gray-400 rounded-lg h-48 flex flex-col justify-center items-center cursor-pointer">
        <label className="flex flex-col justify-center items-center w-full h-full">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex justify-center items-center">
                <LuImagePlus className=" text-gray-400 w-8 h-8" />
            </div>
          <span className="text-gray-700">
            Drop your images here, or{" "}
            <span className="text-red-500 underline">browse</span>
          </span>
          <span className="text-gray-400 text-sm mt-1">Support: JPG, PNG, WEBP (Max 5MB each)</span>
          <input type="file" multiple accept="image/png, image/jpeg, image/webp" onChange={handleFiles} className="hidden"/>
        </label>
      </div>

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-24 border-2 border-gray-300 rounded overflow-hidden">
              <img src={URL.createObjectURL(img)} alt={`Preview ${idx}`} className="w-full h-full object-cover"/>
            </div>
          ))}
        </div>
      )}

      {images.length >= 7 && (
        <p className="text-red-500 mt-2">You can upload a maximum of 7 images.</p>
      )}

      {images.length <= 0 && (
        <p className="text-red-500 mt-2">This field is required</p>
      )}
    </div>
  )
}

export default ImageUpload
