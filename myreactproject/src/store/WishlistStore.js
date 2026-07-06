import { configureStore } from '@reduxjs/toolkit';
import { WishlistSlice} from '../slicer/WishlistSlicer';

export const WishlistStore = configureStore({
  reducer:{
    wishlist: WishlistSlice.reducer
  }
})