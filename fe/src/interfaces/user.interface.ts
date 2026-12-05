// Thông tin đánh giá sách của người dùng
export interface Reviews {
  fullname: string;
  rating: number;
  comment: string;
  role: string;
  avatar: string;
  bookid: string;
  title: string;
  reviewid: string;
}

// Phản hồi API lấy danh sách đánh giá
export interface ResponseGetReviews {
  success: boolean;
  data: Reviews[];
}
