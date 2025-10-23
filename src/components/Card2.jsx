import React from 'react'

import { MdOutlineDeleteForever } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { RemoveItem ,IncrementQty,DecrementQty} from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card2({name,id,price,image,qty} ) {
  let dispatch = useDispatch();

  return (
    <div className='w-full h-[120px]  p-2  flex justify-between shadow-xl'>
      <div className='w-[60%] h-full  flex gap-5 '>
        <div className='w-[50%] h-full overflow-hidden rounded-lg'>
          <img className='object-c' src={image} alt="" />
        </div>
        <div className='e-[40% h-full flex-col] gap-4'>
          <div className='text-lg text-gray-600 font-semibold'>{name}</div>
          <div className='w-[100px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400 text-2xl'>
            <button className='w-[30%] h-full bg-white  flex justify-center items-center font-semibold text-green-500 hover:bg-gray-100'onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}}
            >-</button>
            <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center font-semibold text-green-500'>{qty}</span>
            <button className='w-[30%] h-full bg-white  flex justify-center items-center font-semibold text-green-500 hover:bg-gray-100' 
            onClick={()=>{dispatch(IncrementQty(id))}}>+</button>

          </div>

        </div>
      </div>
      <div className=' flex flex-col justify-end gap-6'>
        <span className='text-xl text-green-400 font-semibold'>{price}/-</span>
        <MdOutlineDeleteForever className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=>{dispatch(RemoveItem(id)), toast.alt("item remove...")}} />

      </div>

    </div>
  )
}

export default Card2
