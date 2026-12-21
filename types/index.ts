export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  image: number;
  carat: string;
  fast: boolean;
  sale: boolean;
  style?: string;
  featured?: boolean;
}
export interface Category {
  id: string;
  name: string;
}
export interface Banner {
  title: string;
  link: string;
  subtitle: string;
}
export interface Catalog {
  products: Product[];
  categories: Category[];
  brands: string[];
  banners: Banner[];
  stores: string[];
}
export interface Line {
  id: number;
  size: string;
  qty: number;
}
export interface Address {
  name: string;
  city: string;
  street: string;
  phone: string;
}
export interface Order {
  id: string;
  items: Line[];
  total: number;
  shipping: string;
  address: Address;
  date: string;
}
export interface Profile {
  name: string;
  email: string;
}
export interface Review {
  id: number;
  body: string;
  rating: number;
}
export interface Personal {
  users: Profile;
  carts: Line[];
  favorites: number[];
  orders: Order[];
  addresses: Address[];
  reviews: Review[];
}
export interface Result<T> {
  items: T[];
  total: number;
}
export interface Filter {
  q: string;
  brand: string;
  max: number | "";
  min: number | "";
  styles: string[];
  carats: number[];
  sort: string;
  page: number;
  fast: boolean;
}
export interface Article {
  title: string;
  body: string[];
}
