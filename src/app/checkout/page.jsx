"use client"
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

function Checkout() {

    const [checkoutItems, setCheckoutItems] = useState([]);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
        clearErrors
    } = useForm();

    async function placeOrder(data){
        data.items = checkoutItems;
        const response = await fetch("/api/order/place", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        const res = await response.json();
        if(res.success){
            toast.success(res.message);
            localStorage.removeItem('checkoutItems');
            localStorage.setItem("cartItemCount",Number(localStorage.getItem("cartItemCount")) - checkoutItems.length)
            window.dispatchEvent(new Event("updateNavbar"));
            router.push(`/order/${res.data}`)
        } else{
            toast.error(res.message);
        }
    }

    async function loadInfo(){
        const res = await fetch("/api/users/getUser", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const data = await res.json();
        if(data.success){
            console.log(data.data);
            setValue("phoneNumber", data.data.phoneNumber);
            setValue("address",data.data.address);
        }
    }

    useEffect(() => {
        localStorage.getItem('checkoutItems') && setCheckoutItems(JSON.parse(localStorage.getItem('checkoutItems')));
        loadInfo();
    }, []);

    return (
        <div className='sm:p-6 p-2'>
            <div>
                <h2 className='sm:text-3xl text-xl font-bold text-gray-800'>Billing Details</h2>
                <form onSubmit={handleSubmit(placeOrder)} className='flex md:flex-row flex-col mt-4 sm:gap-0 gap-6'>
                    <div className='flex flex-col gap-4 sm:w-[50vw] w-full'>
                        <div className='flex flex-col gap-2 items-start'>
                            <label>Phone Number <span className='text-red-600 font-medium'>*</span></label>
                            <input type="text" placeholder='Enter Phone Number' className='bg-gray-200 outline-gray-400 rounded-md px-4 py-1 sm:w-[70%] w-full' {...register("phoneNumber", {required: {value: true, message: "This field is required"}, pattern: {value: /^03\d{9}$/, message: "Phone number should be in correct format"}})} />
                            {errors.phoneNumber && <span className='text-red-600 text-sm'>{errors.phoneNumber.message}</span>}
                        </div>
                        <div className='flex flex-col gap-2 items-start'>
                            <label>Address <span className='text-red-600 font-medium'>*</span></label>
                            <input type="text" placeholder='Enter Complete Address' className='bg-gray-200 outline-gray-400 rounded-md px-4 py-1 sm:w-[70%] w-full' {...register("address", {required: {value: true, message: "This field is required"}})} />
                            {errors.address && <span className='text-red-600 text-sm'>{errors.address.message}</span>}
                        </div>
                        <div className='flex gap-2 items-center'>
                            <input type="checkbox" defaultChecked className="flex items-center justify-center appearance-none w-5 h-5 border-2 border-gray-400 rounded checked:bg-secondary checked:border-secondary checked:after:content-['✓'] checked:after:text-white checked:after:text-sm checked:after:flex checked:after:items-center checked:after:justify-center cursor-pointer transition-all" {...register("saveInfo")} />
                            <span className='sm:text-base text-xs'>Save this information for faster check-out next time</span>
                        </div>
                    </div>
                    <div className='md:w-[40vw] flex flex-col gap-4 items-start'>
                        {checkoutItems.map((item, index) => (
                            <div key={index} className='flex justify-between items-center my-4 w-full'>
                                <div className='flex items-center sm:gap-4 gap-2'>
                                    <img src={item.product.images[0]} className='sm:w-20 w-14 sm:h-20 h-14 object-contain' alt="" />
                                    <h2 className='truncate sm:w-[200px] w-[150px] sm:text-base text-sm'>{item.product.title}</h2>
                                </div>
                                <div>
                                    <span className='sm:font-medium text-secondary sm:text-base text-sm'>Rs. {item.product.price * item.quantity}</span>
                                </div>
                            </div>
                        ))}
                        <div className='w-full'>
                            <div className='border-b my-3 border-gray-300 pb-1 flex justify-between w-full'>
                                <span>Subtotal:</span><span>Rs. {checkoutItems.length > 0 ? checkoutItems.reduce((total, item) => total + (item.product.price * item.quantity), 0) : 0}</span>
                            </div>
                            <div className='border-b my-3 border-gray-300 pb-1 flex justify-between w-full'>
                                <span>Shipping:</span><span>Rs. {checkoutItems.length * 140}</span>
                            </div>
                            <div className='my-3 pb-1 flex justify-between w-full'>
                                <span>Total:</span><span>Rs. {checkoutItems.length > 0 ? checkoutItems.reduce((total, item) => total + (item.product.price * item.quantity), 0) + (checkoutItems.length * 140) : 0}</span>
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <input type="radio" className='accent-black' defaultChecked />
                            <span>Cash on Delivery</span>
                        </div>
                        <div className='flex gap-2'>
                            <input type="text" placeholder='Coupon Code' className='outline-1 outline-gray-400 px-4 py-1 rounded-sm border border-gray-400' />
                            <button className='bg-secondary text-white sm:px-4 px-2 py-1 rounded-sm sm:text-base text-sm cursor-pointer'>Apply Coupon</button>
                        </div>
                        <button type='submit' className='bg-secondary text-white rounded-sm px-6 py-2 cursor-pointer'>Place Order</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Checkout