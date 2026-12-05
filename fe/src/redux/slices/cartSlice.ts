import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, CartState } from "../../interfaces/cart.interface";

//initialState - 
const initialState: CartState = {
    items: [],
    isLoading: false,
    error: null,
}

//createSlice
/**
 * createSlice - Toolkit - redux
 * @param name - tên của slice
 * @param initialState - trạng thái ban đầu
 * @param reducers - các action
 */
export const CartSlice = createSlice({
    name: 'cart',
    initialState: initialState,
    reducers: {
        //Thêm vào giỏ hàng
        /**
         * addToCart - Thêm vào giỏ hàng
         * @param state - Trạng thái hiện tại
         * @param action - Payload chứa thông tin sản phẩm cần thêm
         */
        addToCart: (state: CartState, action: PayloadAction<CartItem>) => {
            const {book, total, quantity} = action.payload;
            const existingItem = state.items.find(item => item.book.bookid === book.bookid);
            if(existingItem) {
                existingItem.quantity += quantity;
            }
            else{
                state.items.push({book, total, quantity});
            }
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            const bookid = action.payload;
            state.items = state.items.filter(item => item.book.bookid !== bookid);
        },
        updateQuantity: (state, action: PayloadAction<{bookid: string, quantity: number}>) => {
            const {bookid, quantity} = action.payload;
            const existingItem = state.items.find(item => item.book.bookid === bookid);
            if(existingItem) {
                existingItem.quantity = quantity;
            }
        },
        clearCart: (state) => {
            state.items = [];
        }
    }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = CartSlice.actions;
export default CartSlice.reducer;