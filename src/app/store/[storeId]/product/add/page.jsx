"use client";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function UploadPage() {
    const [images, setImages] = useState([]);

    const { storeId } = useParams();

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + images.length > 8) {
            alert("You can upload up to 8 images only.");
            return;
        }
        setImages((prev) => [...prev, ...files]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        images.forEach((file) => formData.append("images", file));
        formData.append("title", "Sample Product");
        formData.append("description", "This is a sample product description.");
        formData.append("category", "Sample Category");
        formData.append("price", "19.99");
        formData.append("quantity", "10");
        formData.append("storeId", storeId);

        const res = await fetch("http://localhost:3000/api/product/add", {
        method: "POST",
        body: formData,
        });

        const data = await res.json();
        console.log("Server Response:", data);
    };

    return (
        <div className="p-8 max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-4">Upload up to 8 Images</h2>

        <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="mb-4"
        />

        {images.length > 0 && (
            <ul className="mb-4">
            {images.map((file, i) => (
                <li key={i}>{file.name}</li>
            ))}
            </ul>
        )}

        <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
            Upload
        </button>
        </div>
    );
}