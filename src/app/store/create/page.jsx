"use client"
import React, {useState, useEffect} from 'react'
import { useForm } from "react-hook-form"
import Footer from '@/app/components/Footer'
import { useRouter } from 'next/navigation'

const page = () => {

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        clearErrors
    } = useForm();

    const router = useRouter();

    const [imageUrl, setImageUrl] = useState();
    const [username, setUsername] = useState("");

    const fileInput = watch('coverPicture')

    useEffect(() => {
      if(fileInput?.[0]){
        setImageUrl(URL.createObjectURL(fileInput[0]))
      }
    }, [fileInput])

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        setUsername(user?.username || "");
    }, [])

    const onSubmit = async(d) => {
        const formData = new FormData();
        formData.append('name', d.name);
        formData.append('province', d.province);
        formData.append('coverPicture', d.coverPicture[0]);

        const response = await fetch("/api/store/create", {
            method: "POST",
            body: formData,
        })
        const result = await response.json();
        
        if(result.success){
            router.push(`/store/${result.data.id}`);
        }
    }

    return (
        <>
            <div className='sm:px-16 px-4 py-4'>
                <div className='flex justify-between items-center font-bold my-6 sm:text-base text-xs'>
                    <span>Create your store</span>
                    <span>Welcome! <span className='text-secondary'>{username}</span></span>
                </div>
                <div className='shadow-md p-5 sm:w-fit w-[85vw] mx-auto rounded-md'>
                    <h2 className='text-secondary font-semibold my-2'>Enter Store Info</h2>
                    <form className='flex justify-between flex-col gap-12 my-4' onSubmit={handleSubmit(onSubmit)}>
                        <div className='flex justify-between sm:flex-row flex-col gap-10'>
                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700'>Store Name</label>
                                <input type="text" placeholder='Enter store name' className='bg-gray-200 py-1 px-2 outline-none sm:w-[220px] w-full rounded-sm text-gray-600 placeholder:text-gray-500' {...register("name", {required: {value: true, message: "Store name is required"}, minLength: {value: 4, message: "Store name should be atleast 4 characters long"}})} />
                                {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700'>Province</label>
                                <select className='outline-none bg-gray-200 rounded-sm py-1 px-2 text-gray-600 sm:w-[220px] w-full' {...register("province", {required: {value: true, message: "Province is required"}})}>
                                    <option value="">Select Province</option>
                                    <option value="Punjab">Punjab</option>
                                    <option value="Sindh">Sindh</option>
                                    <option value="KPK">KPK</option>
                                    <option value="Balochistan">Balochistan</option>
                                    <option value="Gilgit Baltistan">Gilgit Baltistan</option>
                                    <option value="Islamabad">Islamabad</option>
                                </select>
                                {errors.province && <p className='text-red-500'>{errors.province.message}</p>}
                            </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label className='text-gray-700'>Upload Store Image</label>
                            <div className='text-slate-400 flex flex-col items-center w-full'>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="dropzone-file" 
                                        className="flex flex-col items-center justify-center w-28 h-28 border-2 border-gray-200 hover:border-secondary rounded-full cursor-pointer bg-gradient-to-r from-gray-300 to-gray-200 transition-all duration-300 overflow-hidden group relative">
                                        <div className='w-full h-full relative' style={{backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
                                            {!imageUrl && (
                                                <div className='absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-r from-gray-300 to-[#e3e3e3] group-hover:bg-opacity-90 transition-all duration-300'>
                                                    <svg className="w-8 h-8 mb-2 text-[#A4A4A4] group-hover:text-secondary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                                                    </svg>
                                                    <p className="text-xs text-[#A4A4A4] group-hover:text-secondary">Upload an image</p>
                                                </div>
                                            )}
                                            {imageUrl && (
                                                <div className='absolute inset-0 bg-black opacity-0 group-hover:opacity-50 flex items-center justify-center transition-all duration-300'>
                                                    <p className="text-white text-sm">Change photo</p>
                                                </div>
                                            )}
                                        </div>
                                        <input id="dropzone-file" type="file" className="hidden" accept="image/*" {...register("coverPicture", {required: {value: true, message: "This field is required"}})} />
                                    </label>
                                </div>
                                {errors.profilePicture && <div className='text-red-600 mt-1'>{errors.profilePicture.message}</div>}
                            </div>
                        </div>
                        <div className='flex sm:justify-end justify-center'>
                            <button className='px-6 py-1 bg-secondary text-white rounded-sm cursor-pointer' type='submit'>Create Store</button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default page