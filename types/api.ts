export type PaginationMeta = {
  has_next: boolean;
  limit: number;
  page: number;
  total_count: number;
  total_pages: number;
};

export type User = {
  id: number;
  login: string;
  display_name: string;
  created_at: string;
};

export type LoginResponse = {
  token: string;
  user: User;
};

export type Category = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
};

export type CategoryCollection = {
  categories: Category[];
  pagination: PaginationMeta;
};

export type Restaurant = {
  id: number;
  name: string;
  address: string;
  category_id: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
};

export type RestaurantCollection = {
  restaurants: Restaurant[];
  pagination: PaginationMeta;
};

export type Rating = {
  id: number;
  restaurant_id: number;
  user_id: number;
  score: number;
  created_at: string;
  deleted_at?: string;
};

export type RatingCollection = {
  ratings: Rating[];
};

export type Visit = {
  id: number;
  restaurant_id: number;
  date: string;
  created_at: string;
  deleted_at?: string;
};

export type VisitCollection = {
  visits: Visit[];
  pagination: PaginationMeta;
};

export type Comment = {
  id: number;
  restaurant_id: number;
  user_id: number;
  text: string;
  is_edited: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
};

export type CommentCollection = {
  comments: Comment[];
  pagination: PaginationMeta;
};
