import type { CartItemPayload, AddToCartResponse, GetCartResponse } from "../interfaces/cart.interface";
import axiosClient from "./axiosClient";

const cartApi = {
    addToCart(payload: CartItemPayload): Promise<AddToCartResponse> {
        return axiosClient.post('/cart', payload);
    },
    getCart(): Promise<GetCartResponse> {
        return axiosClient.get('/cart');
    }
};

export default cartApi;