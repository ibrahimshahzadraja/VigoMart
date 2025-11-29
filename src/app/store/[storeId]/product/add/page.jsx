"use client"
import React, { useState } from "react";
import ImageUpload from "@/app/components/ImageUpload";
import { FiArrowLeft } from "react-icons/fi";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const ImageUploader = () => {

    const router = useRouter();
    const {storeId} = useParams();

    const [images, setImages] = useState([]);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        clearErrors
    } = useForm()

    const categories = [
        "Electronics",
        "Fashion",
        "Home & Living",
        "Sports",
        "Books",
        "Toys",
        "Beauty",
        "Accessories",
    ];

    const onSubmit = async (d) => {
        const formData = new FormData();
        if(images.length <= 0 || images.length > 5) return;
        images.forEach((file) => formData.append("images", file));
        formData.append("title", d.title);
        formData.append("description", d.description);
        formData.append("category", d.category);
        formData.append("price", d.price);
        formData.append("quantity", d.quantity);
        formData.append("storeId", storeId);

        const res = await fetch("/api/product/add", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        if(data.success){
            toast.success(data.message);
            router.push(`/store/${storeId}`);
        } else{
            toast.error(data.message)
        }
    };

    return (
        <div className="xs:p-6 p-2">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => {router.push(`/store/${storeId}`)}}>
                <FiArrowLeft />
                <span className="font-medium">Back to Dashboard</span>
            </div>
            <div className="my-4">
                <div className="my-2">Add New Product</div>
                <div className="text-gray-600 xs:text-sm text-xs">Fill in the details below to add a new product to your store</div>
            </div>
            <div className="flex flex-col gap-8 my-8">
                <ImageUpload images={images} setImages={setImages} />
                <form id="addProductForm" onSubmit={handleSubmit(onSubmit)} className="bg-white p-5 rounded-lg border border-gray-300 flex flex-col gap-4 w-[90vw] max-w-[800px] mx-auto">
                    <h2 className="mb-4">Product Details</h2>
                    <div className="flex flex-col gap-1">
                        <label className="font-medium">Product Title <span className="text-red-500 font-bold">*</span></label>
                        <input type="text" placeholder="Enter product title" className="bg-gray-100 px-3 py-1 rounded-md" {...register("title", {required: { value: true, message: "This field is required" }, minLength: { value: 4, message: "Title must be at least 4 characters" }})} />
                        {errors.title && <p className="text-red-500">{errors.title.message}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="font-medium">Product Description <span className="text-red-500 font-bold">*</span></label>
                        <textarea type="text" placeholder="Describe your product in detail..." className="bg-gray-100 px-3 py-1 rounded-md resize-none" rows={2} {...register("description", {required: { value: true, message: "This field is required" }, minLength: { value: 20, message: "Description must be at least 20 characters" }, maxLength: {value: 2000, message: "Description cannot be more than 2000 characters"}})} />
                        <p className="text-gray-600">0 / 500 characters</p>
                        {errors.description && <p className="text-red-500">{errors.description.message}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="font-medium">Category <span className="text-red-500 font-bold">*</span></label>
                        <select className="bg-gray-100 px-3 py-1 rounded-md text-gray-500 border-0" {...register("category", {required: { value: true, message: "This field is required" }})}>
                            {categories.map((category) => (
                                <option className="bg-white" key={category} value={category}>
                                {category}
                                </option>
                            ))}
                        </select>
                        {errors.category && <p className="text-red-500">{errors.category.message}</p>}
                    </div>
                    <div className="flex gap-8 sm:flex-row flex-col">
                        <div className="flex flex-1 flex-col gap-1">
                            <label className="font-medium">Price (PKR) <span className="text-red-500 font-bold">*</span></label>
                            <input type="number" placeholder="0.00" className="bg-gray-100 px-3 py-1 rounded-md" {...register("price", {required: { value: true, message: "This field is required" }, min: {value: 10, message: "Price cannot be less than 10"}})} />
                            {errors.price && <p className="text-red-500">{errors.price.message}</p>}
                        </div>
                        <div className="flex flex-1 flex-col gap-1">
                            <label className="font-medium">Quantity <span className="text-red-500 font-bold">*</span></label>
                            <input type="number" placeholder="0" className="bg-gray-100 px-3 py-1 rounded-md" {...register("quantity", {required: { value: true, message: "This field is required" }, min: {value: 1, message: "Quantity cannot be less than 1"}})} />
                            {errors.quantity && <p className="text-red-500">{errors.quantity.message}</p>}
                        </div>
                    </div>
                </form>
                <div className="flex items-center justify-end gap-4 w-[90vw] max-w-[800px] mx-auto">
                    <button className="bg-white rounded-md px-3 py-1 border border-gray-300 cursor-pointer">Cancel</button>
                    <button className="bg-secondary px-2 py-1 rounded-md text-white cursor-pointer" type="submit" form="addProductForm">Add product</button>
                </div>
            </div>
        </div>
    );
};

export default ImageUploader;