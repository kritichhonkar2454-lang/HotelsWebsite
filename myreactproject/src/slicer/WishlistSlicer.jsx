import { createSlice } from '@reduxjs/toolkit';
import { useReducer } from 'react';



const initialState = {value: []
}

export const WishlistSlice = createSlice({
  name:"wishlist",
  initialState,
  reducers:{
    addToWish(state,action){
      state.value.push(action.payload)
      
    }
  }
  
  
})

// Action creators are generated for each case reducer function
export const { addToWish } = WishlistSlice.actions
export default WishlistSlice.reducer