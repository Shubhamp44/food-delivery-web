import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from '../redux/cartSlice';
import { useSelector, useDispatch } from "react-redux";
import { toast } from 'react-toastify';

function Card({name,image,id,price,type}) {
    const dispatch = useDispatch();

  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-4 border-green-400'>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
            <img src={image} alt="" className='object-cover' />
        </div>
        <div className='text-2xl font-semibold'>
            {name}
        </div>
        <div className='w-full flex justify-between items-center'>
           <div className='text-lg font-bold text-green-500'>Rs {price}/-</div> 
            <div className='flex justify-center items-center gap-2 text-green-500 text-lg font-bold '>
          {type==="veg"?<LuLeafyGreen />:<GiChickenOven />}  
            <span>{type}</span>

           </div>

        </div>
        <button className='w-full rounded-lg p-4 bg bg-green-500 font-semibold text-white hover:bg-green-300 transition-all' onClick={()=>{dispatch(AddItem({id:id,name:name,price,image:image,qty:1}));
      toast.success(" Item Added ")}
      }>Add to Dish</button>
    </div>
  )
}

export default Card