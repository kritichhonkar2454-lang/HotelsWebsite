import { createSlice } from '@reduxjs/toolkit';



const initialState = {
  value: [],
};

export const WishlistSlice = createSlice({
  name:"wishlist",
  initialState,
  reducers: {
    
  }
  
})

// Action creators are generated for each case reducer function
export const { } = WishlistSlice.actions

export default WishlistSlice.reducer