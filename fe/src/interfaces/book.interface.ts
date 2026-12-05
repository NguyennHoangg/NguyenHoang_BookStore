// Thông tin một cuốn sách
export interface Book {
  bookid: string;
  title: string;
  author: string;
  price: number | string;
  compareatprice: number | string;
  imageurl: string;
  url: string;
  description?: string;
  isactive: boolean;
  createdAt: string;
  categoryname: string;
  publishername: string;
  stock?: number;
  pages?: number;
  releaseyear?: number;
  discount?: number | string;
  rating?: number | string;
  soldcount?: number;
}

// Tham số truy vấn khi lấy danh sách sách
export interface GetBooksParams {
  limit?: number;
  cursor?: string;
  sortBy?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
}

// Phản hồi API lấy danh sách sách (phân trang cursor)
export interface GetBooksResponse {
  success: boolean;
  data: Book[];
  pagination: {
    nextCursor: string | null;
    hasNextPage: boolean;
    limit: number;
  };
}

// Phản hồi API lấy sách yêu thích
export interface GetFavoriteBooksResponse {
  success: boolean;
  data: Book[];
}

// Phản hồi API lấy sách bán chạy
export interface GetTopSellingBooksResponse {
  success: boolean;
  data: Book[];
}

// Phản hồi API lấy sách theo danh mục
export interface GetBooksByCategoryResponse {
  success: boolean;
  data: Book[];
}

// Phản hồi API lấy sách mới
export interface GetNewBooks {
  success: boolean;
  data: Book[];
}

// Thông tin danh mục sách
export interface Category {
  categoryid: string;
  categoryname: string;
  description: string;
  slug: string;
  quantity: string; // PostgreSQL COUNT trả về bigint dạng string
}

// Phản hồi API lấy danh sách danh mục
export interface GetCategoriesResponse {
  success: boolean;
  data: Category[];
}

// Các kiểu sắp xếp danh sách sách
export type SortBy = "default" | "price_asc" | "price_desc" | "newest" | "title_asc";

// Bộ lọc danh sách sách
export interface BookFilters {
  sortBy?: SortBy;
  priceRange?: [number, number] | null;
  rating?: number | null;
}
