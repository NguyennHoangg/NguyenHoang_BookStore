import axiosClient from "./axiosClient";
import type { CreateOrderRequest, OrderResponse } from "../interfaces/order.interface";

export const OrderApi = {
    createOrder: async (data : CreateOrderRequest) => {
        return await axiosClient.post<OrderResponse>("/order", data);
    }
}