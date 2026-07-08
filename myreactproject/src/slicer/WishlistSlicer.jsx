import { createSlice } from '@reduxjs/toolkit';
import { useReducer } from 'react';



const initialState = {value: []
}

export const WishlistSlice = createSlice({
  name:"wishlist",
  initialState,
  reducers:{
    addToWish(state,action){
      const exist=state.value.find((el)=>el.id==action.payload.id)
      if(exist){
        alert("already exist")
      }
      else{
        state.value.push(action.payload)
      }
      
      
    },
   removeTowish(state,action){
   state.value = state.value.filter((el)=>el.id!==action.payload)
   }
  }
  
  
})

// Action creators are generated for each case reducer function
export const { addToWish ,removeTowish} = WishlistSlice.actions
export default WishlistSlice.reducer