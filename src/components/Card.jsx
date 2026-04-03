import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from 'react-redux'
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({ name, image, id, price, type }) {
  
  let dispatch = useDispatch()

  return (
      <div className='w-[180px] md:w-[240px] h-[280px] md:h-[340px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg 
      border-2 border-transparent hover:border-amber-300'>
      
          <div className='w-[100%] h-[60%] overflow-hidden'>
              <img src={image} className='rounded-lg object-cover'/>
          </div>
          <div className='text-2xl font-semibold'>{name}</div>
          <div className='w-full flex items-center justify-between text-amber-600 text-[15px]'>
              <div className='font-bold'>Rs {price}/-</div>
              <div className='flex items-center justify-center gap-2 font-semibold'>
                  {type === 'veg'? <LuLeafyGreen /> : <GiChickenOven />}<span>{type}</span></div>
          </div>
      <button className='w-[100%] p-2.5 bg-amber-100 font-semibold rounded-lg outline-none text-gray-700
          hover:bg-amber-200 transition-all cursor-pointer active:bg-amber-300'
        onClick={() => {
          dispatch(AddItem({ name, image, id, price, type, quantity: 1 }));
          toast.success("Item Added")
        }}>Add to dish</button>
    </div>
  )
}

export default Card