import React from 'react'
import image1 from '../assets/image1.avif'
import { IoTrashBin } from "react-icons/io5";
import { useDispatch } from 'react-redux';
import { DecreaseQuantity, IncreaseQuantity, RemoveItem } from '../redux/cartSlice';

function Card2({ name, price, image, id, quantity }) {
    
    let dispatch = useDispatch()

  return (
      <div className='w-full h-[120px] rounded-xl mt-[30px] p-2  shadow-xl flex justify-between items-center'>
          <div className='w-[60%] h-full flex justify-between'>
              <div className='w-[50%] h-full overflow-hidden'>
                  <img src={image} className='object-cover'/>
              </div>
              <div className='w-[40%] h-full flex flex-col gap-5 items-center justify-center'>
                  <div className='text-lg text-gray-600 font-semibold'>{name}</div>
                  <div className='w-[100px] h-[40px] flex items-center justify-center rounded-lg overflow-hidden 
                  shadow-lg  text-xl font-semibold'>
                      <button className='w-[30%] h-full text-red-700 flex items-center justify-center
                       hover:bg-red-100 bg-red-50 active:bg-red-200 cursor-pointer transition-all' onClick={() => {
                           quantity>1 ? dispatch(DecreaseQuantity(id)) : 1
                       }}>-</button>
                      <span className='w-[40%] h-full bg-gray-200 flex items-center justify-center'>{quantity}</span>
                      <button className='w-[30%] h-full text-blue-700 flex items-center justify-center
                      hover:bg-blue-100 bg-blue-50 active:bg-blue-200 cursor-pointer transition-all' onClick={() => {
                          dispatch(IncreaseQuantity(id))
                      }}>+</button>
                  </div>
              </div>
          </div>

          <div className='flex flex-col items-end gap-9 justify-center'>
              <span className='text-xl text-amber-600 font-semibold'>Rs {price}/-</span>
              <IoTrashBin className='w-[25px] h-[30px] text-red-600 hover:text-red-700 active:text-red-800
                  cursor-pointer' onClick={()=>dispatch(RemoveItem(id))}/>
          </div>
    </div>
  )
} 

export default Card2