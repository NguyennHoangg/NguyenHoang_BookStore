import cartApi from "../api/cart.api";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../redux/store";
import { addToCart, removeFromCart } from "../redux/slices/cartSlice";
import { type CartItemPayload } from "../interfaces/cart.interface";

export default function useCart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const addIttemToCart = async (item: CartItemPayload) => {
    try {
      const response = await cartApi.addToCart(item);
      if (response.success) {
        dispatch(addToCart(response.item));
      }
    } catch (error) {
        console.error("Error adding item to cart:", error);
    }
  };
}
