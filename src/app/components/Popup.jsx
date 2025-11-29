import React from 'react'
import { IoInformationCircleOutline } from "react-icons/io5";

const Popup = ({message, redText, greenText, redFn, greenFn, clickOutside}) => {
  return (
    <div className='h-full w-full bg-[#a2a2a2bd] fixed top-0 left-0 z-20' onClick={clickOutside}>
      <div className='bg-[#252525] text-slate-200 rounded-md flex flex-col items-center justify-center gap-6 w-fit p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
        <IoInformationCircleOutline className='w-6 h-6 text-gray-400' />
        <p>{message}</p>
        <div className='flex gap-8'>
          <button className='bg-red-600 px-4 py-1 rounded-md cursor-pointer' onClick={redFn}>{redText}</button>
          <button className='bg-green-600 px-4 py-1 rounded-md cursor-pointer' onClick={greenFn}>{greenText}</button>
        </div>
      </div>
    </div>
  )
}

export default Popup