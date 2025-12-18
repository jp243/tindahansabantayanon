// Marketplace type definitions

export interface User {
  id: string;
  role: 'admin' | 'vendor' | 'customer';
  name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  status: 'active' | 'inactive' | 'banned';
  created_at: string;
}

export interface Store {
  id: string;
  vendor_id?: string;
  name: string;
  slug: string;
  logo_url?: string;
  cover_url?: string;
  description?: string;
  address?: string;
  city?: string;
  province?: string;
  phone?: string;
  email?: string;
  is_approved: boolean;
  is_active: boolean;
  rating_avg: number;
  rating_count: number;
  created_at: string;
}

export interface Category {
  id: string;
  parent_id?: string;
  name: string;
  slug: string;
  icon?: string;
  image_url?: string;
  is_active: boolean;
  sort_order: number;
  children?: Category[];
}

export interface Product {
  id: string;
  store_id: string;
  store?: Store;
  category_id?: string;
  category?: Category;
  name: string;
  slug: string;
  sku?: string;
  description?: string;
  price: number;
  sale_price?: number;
  stock: number;
  low_stock_threshold: number;
  is_active: boolean;
  is_approved: boolean;
  is_featured: boolean;
  rating_avg: number;
  rating_count: number;
  sold_count: number;
  created_at: string;
  images?: ProductImage[];
  variants?: ProductVariant[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  is_primary: boolean;
  sort_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  value: string;
  additional_price: number;
  stock: number;
  sku?: string;
}

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string;
  product?: Product;
  variant_id?: string;
  variant?: ProductVariant;
  quantity: number;
  unit_price: number;
}

export interface Cart {
  id: string;
  user_id?: string;
  session_id?: string;
  items: CartItem[];
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string;
  store_id: string;
  store?: Store;
  status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  subtotal: number;
  shipping_fee: number;
  discount_total: number;
  total: number;
  payment_method: 'cod' | 'gcash' | 'paymaya' | 'card' | 'bank';
  payment_status: 'unpaid' | 'paid' | 'refunded';
  shipping_name?: string;
  shipping_phone?: string;
  shipping_address?: string;
  shipping_city?: string;
  shipping_province?: string;
  shipping_postal?: string;
  notes?: string;
  commission_rate: number;
  commission_amount: number;
  created_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product?: Product;
  variant_id?: string;
  product_name: string;
  variant_name?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Review {
  id: string;
  order_item_id: string;
  product_id: string;
  user_id: string;
  user?: User;
  rating: number;
  comment?: string;
  images?: string[];
  is_approved: boolean;
  vendor_reply?: string;
  vendor_reply_at?: string;
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  amount: number;
  store_id?: string;
  min_total: number;
  max_discount?: number;
  usage_limit?: number;
  used_count: number;
  start_at?: string;
  end_at?: string;
  is_active: boolean;
}

export interface Banner {
  id: string;
  title?: string;
  image_url: string;
  link_url?: string;
  position: string;
  sort_order: number;
  is_active: boolean;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message?: string;
  data?: Record<string, any>;
  is_read: boolean;
  created_at: string;
}
