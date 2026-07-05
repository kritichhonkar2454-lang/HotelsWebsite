import { configureStore } from '@reduxjs/toolkit'

import { WishlistSlice } from '../slicer/WishlistSlice'

export const WishlistStore = configureStore({
  reducer:{
    wishlist1 : WishlistSlice.reducer
  }
})