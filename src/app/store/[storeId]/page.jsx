"use client"
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { GoPlus } from "react-icons/go";
import { useRouter } from 'next/navigation';
import { Package, DollarSign, Star, Trash2 } from 'lucide-react';
import { LuPencil } from "react-icons/lu";
import { toast } from 'react-toastify';
import Popup from '@/app/components/Popup';

const Product = ({product}) => {
    return(
        <div className='flex items-center gap-2'>
            <img src={product.images[0]} className='w-18 h-18 rounded-lg' alt="Product Picture" />
            <div className='flex flex-col gap-1'>
                <h3 className='font-medium'>{product.title}</h3>
                <p className='text-gray-600 truncate w-60'>{product.description}</p>
            </div>
        </div>
    )
}

const page = () => {

    const [storeData, setStoreData] = useState({});
    const [productData, setProductData] = useState([]);
    const [productSelected, setProductSelected] = useState(0);

    const { storeId } = useParams()
    const router = useRouter();

    async function getStoreData() {
        const response = await fetch("/api/store/getById", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ storeId }),
        })
        const result = await response.json();
        if(result.success){
            setStoreData(result.data.store);
            setProductData(result.data.products);
        } else{
            toast.error(result.message);
        }
    }

    async function deleteProduct() {
        setProductSelected(0);
        const response = await fetch("/api/product/remove", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ productId: productSelected }),
        })
        const result = await response.json();
        if(result.success){
            toast.success("Product deleted successfully");
            getStoreData();
        } else{
            toast.error(result.message);
        }
    }

    useEffect(() => {
        getStoreData();
    }, [])

    return (
        <div className='sm:px-10 px-2 py-5'>
            <div className='flex justify-between items-center mb-8'>
                <div className='flex flex-col gap-2'>
                    <h2 className='font-bold sm:text-2xl text-xl'>{storeData.name}</h2>
                    <p className='text-gray-600 sm:text-sm xs:text-xs text-[8px]'>Manage your products and view sales analytics</p>
                </div>
                <div className='flex items-center gap-6'>
                    <button onClick={() => router.push(`/store/${storeId}/product/add`)} className='flex items-center gap-1 bg-secondary text-white px-2 pr-3 py-1 rounded-md cursor-pointer sm:text-base text-xs'><GoPlus className='w-5 h-5' />Add Product</button>
                    <button onClick={() => router.push(`/store/${storeId}/offers`)} className='flex items-center gap-1 bg-secondary text-white px-2 pr-3 py-1 rounded-md cursor-pointer sm:text-base text-xs'><DollarSign />Show Offers</button>
                </div>
            </div>
            <div className='grid md:grid-cols-4 grid-cols-2 place-items-center gap-4'>
                <div className='flex flex-col gap-4 rounded-xl border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Total Products</p>
                    <p className="text-gray-900">{productData.length}</p>
                </div>
                <div className='flex flex-col gap-4 rounded-xl border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-green-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Total Sales</p>
                    <p className="text-gray-900">{productData.reduce((acc, item) => acc + item.sold, 0)} units</p>
                </div>
                <div className='flex flex-col gap-4 rounded-xl border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-purple-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Revenue</p>
                    <p className="text-gray-900">Rs. {productData.reduce((acc, item) => acc + item.sold * item.price, 0)}</p>
                </div>
                <div className='flex flex-col gap-4 rounded-xl border border-gray-300 bg-white p-5 max-w-[220px] w-full'>
                    <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Star className="w-6 h-6 text-yellow-600" />
                    </div>
                    </div>
                    <p className="text-gray-600 mb-1">Average Rating</p>
                    <div className="text-gray-900 flex items-center gap-2">{productData.reduce((acc, item) => acc + item.reviewCount, 0) > 0 ? (productData.reduce((acc, item) => acc + item.stars, 0) / productData.reduce((acc, item) => acc + item.reviewCount, 0)).toFixed(1) : 0}
                        <div className="flex">
                        {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`w-4 h-4 ${
                            i < Math.round(parseFloat(productData.reduce((acc, item) => acc + item.reviewCount, 0) > 0 ? (productData.reduce((acc, item) => acc + item.stars, 0) / productData.reduce((acc, item) => acc + item.reviewCount, 0)).toFixed(2) : 0))
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                        />
                        ))}
                    </div>
                    </div>
                </div>
            </div>
            {productData.length > 0 && <div className='w-full bg-white rounded-xl border border-gray-300 my-8'>
                <div className='p-5 border-b border-gray-300'>
                    <h2 className='text-xl font-semibold'>Products</h2>
                    <p className='text-gray-600'>Manage and track your product inventory</p>
                </div>
                <table className="w-full table-auto border-collapse">
                    <thead className='my-2'>
                        <tr>
                        <th className="text-left p-2">Product</th>
                        <th className="text-left p-2">Category</th>
                        <th className="text-left p-2">Price</th>
                        <th className="text-left p-2">Stock</th>
                        <th className="text-left p-2">Sales</th>
                        <th className="text-left p-2">Rating</th>
                        <th className="text-left p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productData.map((product, index) => (
                            <tr className="border-t border-gray-300" key={index}>
                                <td className="p-2"><Product product={product} /></td>
                                <td className="p-2"><p className="font-medium rounded-lg text-sm px-1 border border-gray-300 inline-block">{product.category}</p></td>
                                <td className="p-2">Rs. {product.price}</td>
                                <td className="p-2">{product.quantity}</td>
                                <td className="p-2">{product.sold}</td>
                                <td className="p-2"><div className="flex items-center gap-1 whitespace-nowrap"><Star className="fill-yellow-400 text-yellow-400" />{product.reviewCount > 0 ? product.stars / product.reviewCount : 0}</div></td>
                                <td className="p-2">
                                    <div className="flex items-center gap-4 whitespace-nowrap">
                                        <LuPencil className="cursor-pointer" />
                                        <Trash2 className="w-4 h-4 cursor-pointer text-red-500" onClick={() => setProductSelected(product.id)} />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>}
            {productSelected !== 0 && <Popup message={"Are you sure you want to delete the product?"} redText={"No"} greenText={"Yes"} greenFn={() => deleteProduct()} redFn={() => setProductSelected(0)} clickOutside={() => setProductSelected(0)} />}
        </div>
    )
}

export default page
