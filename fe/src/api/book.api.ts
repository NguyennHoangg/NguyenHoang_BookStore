import axiosClient from "./axiosClient";
import type {
    Book,
    GetBooksParams,
    GetBooksResponse,
    GetCategoriesResponse,
    GetFavoriteBooksResponse,
    GetNewBooks,
    GetTopSellingBooksResponse,
} from "../interfaces/book.interface";

const bookApi = {
    getBooks(params: GetBooksParams): Promise<GetBooksResponse> {
        const url = '/books';
        return axiosClient.get(url, { params }) as Promise<GetBooksResponse>;
    },

    getBookByURL(url: string): Promise<Book | null> {
        const normalizedUrl = url.replace(/^\/+/, "");
        const endpoint = `/books/${normalizedUrl}`;
        return axiosClient.get(endpoint) as Promise<Book | null>;
    },

    getFavoriteBooks(): Promise<GetFavoriteBooksResponse> {
        const url = '/books/favorites';
        return axiosClient.get(url) as Promise<GetFavoriteBooksResponse>;
    },

    getTopSellingBooks(params: { limit?: number } = {}): Promise<GetTopSellingBooksResponse> {
        const url = '/books/top-selling';
        return axiosClient.get(url, { params }) as Promise<GetTopSellingBooksResponse>;
    },

    getNewBooks() : Promise<GetNewBooks> {
        const url = '/books/new-books';
        return axiosClient.get(url) as Promise<GetNewBooks>;
    },

    getCategories() : Promise<GetCategoriesResponse> {
        const url = '/books/categories';
        return axiosClient.get(url) as Promise<GetCategoriesResponse>;
    },
};

export default bookApi;  