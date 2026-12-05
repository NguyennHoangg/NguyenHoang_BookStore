import axiosClient from "./axiosClient";
import type { ResponseGetReviews, Reviews } from "../interfaces/user.interface";

export const userApi = {
    // axiosClient interceptor đã unwrap response.data
    // nên response ở đây là backend JSON body: { success, data }
    getReviews: async (): Promise<Reviews[]> => {
        const response = await axiosClient.get<any, ResponseGetReviews>('/users/reviews');
        return response.data;
    }
};

export default userApi;