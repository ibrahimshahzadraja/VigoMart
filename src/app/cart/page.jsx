"use client"
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { FaRegHeart } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { CiShop } from "react-icons/ci";
import { FaAngleRight } from "react-icons/fa";
import { GoPlus } from "react-icons/go";
import { LuMinus } from "react-icons/lu";
import { useRouter } from 'next/navigation';

function Cart() {

    const [cart, setCart] = useState([]);
    const [selected, setSelected] = useState([]);

    const router = useRouter();

    async function getCartItems(){
        const res = await fetch("/api/cart/get", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await res.json();
        if(data.success){
            setCart(data.data);
            localStorage.setItem('cartItemCount', data.data.length);
            window.dispatchEvent(new Event("updateNavbar"));
        } else{
            toast.error(data.message);
        }
    }

    async function removeFromCart(product_id){
        const res = await fetch("/api/cart/remove", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ product_id }),
        });
        const data = await res.json();
        if(data.success){
            toast.success(data.message);
            setCart(prevCart => prevCart.filter(item => item.product.id !== product_id));
            setSelected(prev => prev.filter(item => item.product.id !== product_id));
            localStorage.setItem('cartItemCount', cart.length - 1);
            window.dispatchEvent(new Event("updateNavbar"));
        } else{
            toast.error(data.message);
        }
    }

    async function updateQuantity(action, index) {
        if(action === 'increment' && cart[index].product.quantity > cart[index].quantity && cart[index].quantity < 10){
            setCart(prevCart => {
                const newCart = [...prevCart];
                newCart[index].quantity += 1;
                return newCart;
            });
        }
        else if(action === 'decrement' && cart[index].quantity > 1){
            setCart(prevCart => {
                const newCart = [...prevCart];
                newCart[index].quantity -= 1;
                return newCart;
            });
        }
    }

    useEffect(() => {
        getCartItems();
    }, []);

    return (
        <>
            <div className='sm:px-12 px-2 py-4'>
                <div className='text-xl font-medium mb-8'>My Cart</div>
                {cart.map((item, index) => (
                    <div className='flex justify-between items-start my-4' key={index}>
                        <div className='flex items-center gap-4'>
                            <input type="checkbox" className="cursor-pointer" checked={selected.some(s => s.product.id === item.product.id)} onChange={() => {
                            setSelected(prev => {
                                const exists = prev.some(s => s.product.id === item.product.id);
                                if (exists) return prev.filter(s => s.product.id !== item.product.id);
                                else return [...prev, item];});}}/>
                            <img src={item.product.images[0]} className='w-20 h-20 object-contain' alt="" />
                            <div>
                                <span className='font-medium cursor-pointer flex gap-1 items-center' onClick={() => router.push(`/store/${item.store.id}`)}><CiShop />{item.store.name}<FaAngleRight className='mx-2' /></span>
                                <h2>{item.product.title}</h2>
                                <span className='text-secondary'>Rs. {item.product.price}</span>
                            </div>
                        </div>
                        <div className='flex justify-between gap-16'>
                            <div className='flex flex-col justify-center items-center gap-3'>
                                <div className='flex items-center gap-8 text-gray-500'>
                                    <FaRegHeart className='w-5 h-5 cursor-pointer' />
                                    <RiDeleteBinLine className='w-5 h-5 cursor-pointer' onClick={() => removeFromCart(item.product.id)} />
                                </div>
                            </div>
                            <div className="flex items-center">
                                <button className="bg-gray-200 p-2 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("decrement", index)}><LuMinus className="w-5 h-5" /></button>
                                <span className="w-16 text-center text-lg flex items-center justify-center">{item.quantity}</span>
                                <button className="bg-gray-200 p-2 hover:bg-secondary hover:text-white transition-all cursor-pointer flex items-center justify-center" onClick={() => updateQuantity("increment", index)}><GoPlus className="w-5 h-5" /></button>
                            </div>
                        </div>
                    </div>))}
                    <div className='float-right'>
                        <div className='border-2 border-gray-400 rounded-md p-4 w-fit'>
                            <h2 className='font-medium text-lg'>Cart Total</h2>
                            <div className='border-b my-3 border-gray-300 pb-1 flex justify-between w-[200px]'>
                                <span>Subtotal:</span><span>Rs. {selected.length > 0 ? selected.reduce((total, item) => total + (item.product.price * item.quantity), 0) : 0}</span>
                            </div>
                            <div className='border-b my-3 border-gray-300 pb-1 flex justify-between w-[200px]'>
                                <span>Shipping:</span><span>Rs. {selected.length * 140}</span>
                            </div>
                            <div className='border-b my-3 border-gray-300 pb-1 flex justify-between w-[200px]'>
                                <span>Total:</span><span>Rs. {selected.length > 0 ? selected.reduce((total, item) => total + (item.product.price * item.quantity), 0) + (selected.length * 140) : 0}</span>
                            </div>
                            <div className='flex justify-center mt-6'>
                                <button disabled={selected.length <= 0} className='bg-secondary text-white rounded-md px-4 py-1 cursor-pointer' onClick={() => {localStorage.setItem("checkoutItems", JSON.stringify(selected)); router.push("/checkout")}}>Proceed to Checkout</button>
                            </div>
                        </div>
                    </div>
            </div>
        </>
    )
}

export default Cart
