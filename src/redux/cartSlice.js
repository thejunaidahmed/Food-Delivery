import {createSlice} from "@reduxjs/toolkit"


const cartSlice = createSlice({
    name: "card",
    initialState: [],
    reducers: {
       AddItem: (state, action) => {
          let existItem = state.find((item) => item.id === action.payload.id)
       if(existItem) {
          return state.map((item) => (item.id===action.payload.id ? {...item,quantity:item.quantity+1} : item))
       } else {
          state.push(action.payload)
       }
        },
        RemoveItem: (state , action) => {
           return state.filter((item)=>item.id!==action.payload)
       },
       IncreaseQuantity: (state, action) => {
           return state.map((item) => (item.id===action.payload ? {...item,quantity:item.quantity+1} : item))
       },
       DecreaseQuantity: (state, action) => {
          return state.map((item) => (item.id===action.payload ? {...item,quantity:item.quantity-1} : item))
       }
     }
})

export const { AddItem,RemoveItem,IncreaseQuantity,DecreaseQuantity } = cartSlice.actions
export default cartSlice.reducer