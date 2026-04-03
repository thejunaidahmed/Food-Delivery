import React, { useContext, useEffect } from 'react'
import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { dataContext } from '../Context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';


function Nav() {

  const { input, setInput, cate, setCate, toggle, setToggle } = useContext(dataContext)
  
  useEffect(() => {
    const newList = food_items.filter((item) => (
      item.food_name.includes(input) || item.food_name.toLowerCase().includes(input)
    ))
    setCate(newList)
  }, [input])
  

  let items = useSelector(state => state.cart)
  

  return (
      <div className='w-full h-[100px] flex items-center justify-between px-3 md:px-8'>
      <div className='w-[50px] md:w-[60px] h-[50px] md:h-[60px] bg-white flex items-center justify-center rounded-md shadow-md'>
        <IoFastFood className='w-[25px] md:w-[30px] h-[25px] md:h-[30px] text-amber-600'/>
      </div>
      <form className='w-[65%] h-[50px] md:h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md'
      onSubmit={(e)=>e.preventDefault()}>
        <FaSearch className='text-amber-600 w-[20px] h-[20px]'/>
        <input type='text' placeholder='Search Items...' className='w-[100%] outline-none text-[15px] md:text-[20px]'
          onChange={(e)=>setInput(e.target.value)} value={input}
        />
      </form>
      <div className='w-[50px] md:w-[60px] h-[50px] md:h-[60px] bg-white flex items-center justify-center rounded-md shadow-md 
      relative hover:bg-amber-100 active:bg-amber-200 transition-all cursor-pointer' onClick={()=>setToggle(!toggle)}>
        <span className='absolute top-0 right-2.5 text-amber-600 font-bold text-[12px] md:text-[15px]'>{items.length}</span>
        <RiShoppingBag4Fill className='w-[20px] md:w-[30px] h-[20px] md:h-[30px] text-amber-600'/>
      </div>
      </div>
  )
}

export default Nav