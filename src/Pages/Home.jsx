import React, { useContext } from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { Category } from '../Category.jsx'
import { food_items } from '../food.js'
import Card from '../components/Card.jsx'
import { dataContext } from '../Context/UserContext.jsx'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2.jsx'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify';

function Home() {

  const {cate,setCate,input,toggle,setToggle} = useContext(dataContext)

  const filterCategory = (category) => {
    if (category === 'All') {
      setCate(food_items)
    } else {
      const update = food_items.filter((items) => (
        items.food_category.toLowerCase() === category.toLowerCase()
      ))
      setCate(update)
    }
  }
  
  let items = useSelector(state => state.cart)

  let subTotal = items.reduce((total, item) => total + item.quantity * item.price, 0)
  let delivery = 200
  let taxes = subTotal*3/100
  let total = Math.floor(subTotal+delivery+taxes) 

  return (
      <div className='bg-slate-200 w-full min-h-[100vh]'>
      <Nav />
      
      {input ? null : <div className='flex items-center justify-start gap-6 w-full 
      overflow-x-auto md:justify-center md:overflow-x-hidden no-scrollbar'>
        {Category.map((item) => {
          return <div key={item.id} className='flex items-center justify-center flex-col w-[110px] h-[120px]
           bg-white gap-5 shadow-xl rounded-lg text-[15px] font-bold text-gray-600 hover:bg-amber-100 transition-all
           cursor-pointer duration-200 active:bg-amber-200 shrink-0' onClick={()=>filterCategory(item.name)}>
            <div>{item.image}</div>
            <div>{item.name}</div>
          </div>
        })}
      </div>}

             <div className='w-full pt-8 pb-8'>
           {cate.length === 0 ? (
             <div className='w-full flex items-center justify-center min-h-[60vh]'>
               <div className='text-gray-400 text-[50px] font-semibold'>No Items</div>
             </div>
           ) : (
             <div className='w-full flex flex-wrap gap-2 md:gap-5 justify-center items-center'>
               {cate.map((item) => {
                 return <div key={item.id}>
                   <Card name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type} />
                 </div>
               })}
             </div>
           )}
       </div>
      
      <div className={`md:w-[50%] w-[100%] h-[100%] fixed top-0 right-0 bg-white shadow-xl py-4 px-3 transition-all duration-500 flex flex-col
      ${toggle ? "translate-x-0" : "translate-x-full"}`}>
        <header className='w-[100%] flex items-center justify-between flex-shrink-0'>
          <span className='text-amber-600 text-[18px] font-semibold'>Order Items</span>
          <span className='w-[40px] h-[40px] flex items-center justify-center rounded-full hover:bg-amber-100 
          transition-all active:bg-amber-200 cursor-pointer'
            onClick={() => setToggle(!toggle)}><RxCross2 className='w-[30px] h-[30px] text-amber-600' /></span>
        </header>
        
        {items.length!==0  ? <div className='flex-1 overflow-y-auto mt-4'>
          
          <div>
            {items.map((item) => (
            <Card2 key={item.id} name={item.name} price={item.price} image={item.image} id={item.id} quantity={item.quantity} />
          ))}
          </div>
          
          <div>
            <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col p-8 gap-2'>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
              <span className='text-lg text-amber-600 font-semibold'>Rs {subTotal}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
              <span className='text-lg text-amber-600 font-semibold'>Rs {delivery}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
              <span className='text-lg text-amber-600 font-semibold'>Rs {taxes}/-</span>
            </div>
          </div>

          <div className='w-full flex justify-between items-center p-9'>
              <span className='text-2xl text-gray-600 font-semibold'>Total</span>
              <span className='text-2xl text-amber-600 font-semibold'>Rs {total}/-</span>
            </div>
          <button className='w-[100%] p-2.5 bg-amber-100 font-semibold rounded-lg outline-none text-gray-700
          hover:bg-amber-200 transition-all cursor-pointer active:bg-amber-300' onClick={() => {
            toast.success("Order Placed...")
          }}>Place Order</button>
          </div>
          
          
                 </div> : <div className='flex-1 flex items-center justify-center'>
           <div className='text-gray-400 text-center text-xl font-semibold py-8'>Empty Cart</div>
         </div>}

                           </div>
        {!input && <Footer />}
      </div>
   )
 }

export default Home