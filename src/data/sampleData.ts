import { Store, Product, Category, Banner } from '@/types/marketplace';

export const sampleBanners: Banner[] = [
  {
    id: 'banner-1',
    title: 'Shop the Best Deals',
    image_url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853491497_0b21b24c.jpg',
    link_url: '/products',
    position: 'hero',
    sort_order: 0,
    is_active: true,
  },
];

export const sampleCategories: Category[] = [
  { id: 'cat-1', name: 'Fashion', slug: 'fashion', icon: 'shirt', is_active: true, sort_order: 1 },
  { id: 'cat-2', name: 'Electronics', slug: 'electronics', icon: 'smartphone', is_active: true, sort_order: 2 },
  { id: 'cat-3', name: 'Home & Living', slug: 'home-living', icon: 'home', is_active: true, sort_order: 3 },
  { id: 'cat-4', name: 'Beauty & Health', slug: 'beauty-health', icon: 'heart', is_active: true, sort_order: 4 },
  { id: 'cat-5', name: 'Sports & Outdoors', slug: 'sports-outdoors', icon: 'activity', is_active: true, sort_order: 5 },
  { id: 'cat-6', name: 'Groceries', slug: 'groceries', icon: 'shopping-basket', is_active: true, sort_order: 6 },
  { id: 'cat-7', name: 'Toys & Games', slug: 'toys-games', icon: 'gamepad-2', is_active: true, sort_order: 7 },
  { id: 'cat-8', name: 'Automotive', slug: 'automotive', icon: 'car', is_active: true, sort_order: 8 },
  // Subcategories
  { id: 'cat-1-1', parent_id: 'cat-1', name: "Men's Clothing", slug: 'mens-clothing', icon: 'user', is_active: true, sort_order: 1 },
  { id: 'cat-1-2', parent_id: 'cat-1', name: "Women's Clothing", slug: 'womens-clothing', icon: 'user', is_active: true, sort_order: 2 },
  { id: 'cat-1-3', parent_id: 'cat-1', name: 'Shoes', slug: 'shoes', icon: 'footprints', is_active: true, sort_order: 3 },
  { id: 'cat-1-4', parent_id: 'cat-1', name: 'Bags', slug: 'bags', icon: 'briefcase', is_active: true, sort_order: 4 },
  { id: 'cat-2-1', parent_id: 'cat-2', name: 'Mobile Phones', slug: 'mobile-phones', icon: 'smartphone', is_active: true, sort_order: 1 },
  { id: 'cat-2-2', parent_id: 'cat-2', name: 'Laptops', slug: 'laptops', icon: 'laptop', is_active: true, sort_order: 2 },
  { id: 'cat-2-3', parent_id: 'cat-2', name: 'Audio', slug: 'audio', icon: 'headphones', is_active: true, sort_order: 3 },
  { id: 'cat-2-4', parent_id: 'cat-2', name: 'Cameras', slug: 'cameras', icon: 'camera', is_active: true, sort_order: 4 },
];

export const sampleStores: Store[] = [
  {
    id: 'store-1',
    vendor_id: 'vendor-001',
    name: 'Island Goods PH',
    slug: 'island-goods-ph',
    logo_url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853815986_9cdf7ce3.jpg',
    cover_url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853491497_0b21b24c.jpg',
    description: 'Your one-stop shop for quality Filipino products! We offer the best deals on fashion, electronics, and home essentials. Fast shipping nationwide!',
    address: '123 Rizal Street, Brgy. San Antonio',
    city: 'Makati City',
    province: 'Metro Manila',
    phone: '+63 917 123 4567',
    email: 'hello@islandgoods.ph',
    is_approved: true,
    is_active: true,
    rating_avg: 4.8,
    rating_count: 156,
    created_at: '2024-01-15T00:00:00Z',
  },
  {
    id: 'store-2',
    vendor_id: 'vendor-002',
    name: 'City Mart Express',
    slug: 'city-mart-express',
    logo_url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853815847_e3d8bcb1.jpg',
    cover_url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853491497_0b21b24c.jpg',
    description: 'Premium electronics and gadgets at affordable prices! Authorized reseller of top brands. Same-day delivery in Metro Manila!',
    address: '456 Bonifacio Avenue, Brgy. Central',
    city: 'Quezon City',
    province: 'Metro Manila',
    phone: '+63 918 765 4321',
    email: 'support@citymart.ph',
    is_approved: true,
    is_active: true,
    rating_avg: 4.6,
    rating_count: 89,
    created_at: '2024-02-20T00:00:00Z',
  },
];

export const sampleProducts: Product[] = [
  // Island Goods PH Products
  {
    id: 'prod-1',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-1',
    name: 'Premium Cotton Polo Shirt',
    slug: 'premium-cotton-polo-shirt',
    sku: 'IG-POLO-001',
    description: 'High-quality cotton polo shirt perfect for casual and semi-formal occasions. Breathable fabric ideal for Philippine weather. Available in multiple colors.',
    price: 899,
    sale_price: 699,
    stock: 150,
    low_stock_threshold: 10,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.7,
    rating_count: 45,
    sold_count: 234,
    created_at: '2024-03-01T00:00:00Z',
    images: [{ id: 'img-1', product_id: 'prod-1', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853510422_d3b46ed0.png', is_primary: true, sort_order: 0 }],
    variants: [
      { id: 'var-1-1', product_id: 'prod-1', name: 'Size', value: 'S', additional_price: 0, stock: 50 },
      { id: 'var-1-2', product_id: 'prod-1', name: 'Size', value: 'M', additional_price: 0, stock: 50 },
      { id: 'var-1-3', product_id: 'prod-1', name: 'Size', value: 'L', additional_price: 0, stock: 30 },
      { id: 'var-1-4', product_id: 'prod-1', name: 'Size', value: 'XL', additional_price: 50, stock: 20 },
    ],
  },
  {
    id: 'prod-2',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-1',
    name: 'Classic Denim Jeans',
    slug: 'classic-denim-jeans',
    sku: 'IG-JEAN-001',
    description: 'Comfortable stretch denim jeans with modern slim fit. Perfect for everyday wear. Durable stitching and premium quality fabric.',
    price: 1299,
    stock: 85,
    low_stock_threshold: 10,
    is_active: true,
    is_approved: true,
    is_featured: false,
    rating_avg: 4.5,
    rating_count: 32,
    sold_count: 156,
    created_at: '2024-03-05T00:00:00Z',
    images: [{ id: 'img-2', product_id: 'prod-2', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853567156_0b7ae632.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-3',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-4',
    name: 'Leather Crossbody Bag',
    slug: 'leather-crossbody-bag',
    sku: 'IG-BAG-001',
    description: 'Elegant genuine leather crossbody bag with adjustable strap. Multiple compartments for organization. Perfect for work or casual outings.',
    price: 1899,
    sale_price: 1499,
    stock: 45,
    low_stock_threshold: 5,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.9,
    rating_count: 67,
    sold_count: 189,
    created_at: '2024-03-10T00:00:00Z',
    images: [{ id: 'img-3', product_id: 'prod-3', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853739288_b3d845f3.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-4',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-3',
    name: 'Canvas Sneakers Unisex',
    slug: 'canvas-sneakers-unisex',
    sku: 'IG-SHOE-001',
    description: 'Comfortable canvas sneakers suitable for all-day wear. Rubber sole for excellent grip. Available in classic white and black.',
    price: 999,
    sale_price: 799,
    stock: 120,
    low_stock_threshold: 15,
    is_active: true,
    is_approved: true,
    is_featured: false,
    rating_avg: 4.4,
    rating_count: 28,
    sold_count: 98,
    created_at: '2024-03-12T00:00:00Z',
    images: [{ id: 'img-4', product_id: 'prod-4', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853508667_a0824484.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-5',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-2',
    name: 'Floral Summer Dress',
    slug: 'floral-summer-dress',
    sku: 'IG-DRESS-001',
    description: 'Beautiful floral print summer dress. Lightweight and breathable fabric perfect for tropical weather. Flattering A-line silhouette.',
    price: 1199,
    stock: 60,
    low_stock_threshold: 8,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.8,
    rating_count: 52,
    sold_count: 145,
    created_at: '2024-03-15T00:00:00Z',
    images: [{ id: 'img-5', product_id: 'prod-5', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853801188_3fffb796.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-6',
    store_id: 'store-1',
    store: sampleStores[0],
    category_id: 'cat-1-4',
    name: 'Premium Tote Bag',
    slug: 'premium-tote-bag',
    sku: 'IG-BAG-002',
    description: 'Spacious tote bag perfect for work or shopping. Premium materials with reinforced handles.',
    price: 1599,
    sale_price: 1299,
    stock: 70,
    low_stock_threshold: 10,
    is_active: true,
    is_approved: true,
    is_featured: false,
    rating_avg: 4.5,
    rating_count: 29,
    sold_count: 112,
    created_at: '2024-03-18T00:00:00Z',
    images: [{ id: 'img-6', product_id: 'prod-6', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853758151_a98648f3.png', is_primary: true, sort_order: 0 }],
  },
  // City Mart Express Products
  {
    id: 'prod-7',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-3',
    name: 'Wireless Bluetooth Earbuds Pro',
    slug: 'wireless-bluetooth-earbuds-pro',
    sku: 'CM-AUDIO-001',
    description: 'Premium wireless earbuds with active noise cancellation. 24-hour battery life with charging case. IPX5 water resistant for workouts.',
    price: 2499,
    sale_price: 1999,
    stock: 200,
    low_stock_threshold: 20,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.6,
    rating_count: 89,
    sold_count: 456,
    created_at: '2024-03-20T00:00:00Z',
    images: [{ id: 'img-7', product_id: 'prod-7', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853640485_894852e0.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-8',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-1',
    name: 'Smartphone 128GB',
    slug: 'smartphone-128gb',
    sku: 'CM-PHONE-001',
    description: 'Latest smartphone with 6.5" AMOLED display, 128GB storage, 48MP camera. Fast charging and all-day battery life.',
    price: 12999,
    sale_price: 11499,
    stock: 50,
    low_stock_threshold: 5,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.7,
    rating_count: 134,
    sold_count: 289,
    created_at: '2024-03-22T00:00:00Z',
    images: [{ id: 'img-8', product_id: 'prod-8', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853581835_815718b5.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-9',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-2',
    name: 'Gaming Laptop 15.6"',
    slug: 'gaming-laptop-15',
    sku: 'CM-LAPTOP-001',
    description: 'Powerful gaming laptop with RTX graphics, 16GB RAM, 512GB SSD. 144Hz display for smooth gameplay. RGB keyboard included.',
    price: 54999,
    sale_price: 49999,
    stock: 25,
    low_stock_threshold: 3,
    is_active: true,
    is_approved: true,
    is_featured: false,
    rating_avg: 4.5,
    rating_count: 23,
    sold_count: 45,
    created_at: '2024-03-25T00:00:00Z',
    images: [{ id: 'img-9', product_id: 'prod-9', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853584780_14ad5a9c.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-10',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-3',
    name: 'Smart Watch Fitness Tracker',
    slug: 'smart-watch-fitness-tracker',
    sku: 'CM-WATCH-001',
    description: 'Advanced fitness smartwatch with heart rate monitor, GPS, and sleep tracking. 7-day battery life. Water resistant to 50m.',
    price: 3999,
    sale_price: 2999,
    stock: 80,
    low_stock_threshold: 10,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.4,
    rating_count: 56,
    sold_count: 178,
    created_at: '2024-03-28T00:00:00Z',
    images: [{ id: 'img-10', product_id: 'prod-10', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853666059_36e09433.png', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-11',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-3',
    name: 'Portable Bluetooth Speaker',
    slug: 'portable-bluetooth-speaker',
    sku: 'CM-AUDIO-002',
    description: '360-degree sound portable speaker with 12-hour playtime. IPX7 waterproof rating. Built-in microphone for calls.',
    price: 1799,
    sale_price: 1499,
    stock: 100,
    low_stock_threshold: 15,
    is_active: true,
    is_approved: true,
    is_featured: false,
    rating_avg: 4.3,
    rating_count: 41,
    sold_count: 123,
    created_at: '2024-04-01T00:00:00Z',
    images: [{ id: 'img-11', product_id: 'prod-11', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853725555_518f07f6.jpg', is_primary: true, sort_order: 0 }],
  },
  {
    id: 'prod-12',
    store_id: 'store-2',
    store: sampleStores[1],
    category_id: 'cat-2-4',
    name: 'Action Camera 4K',
    slug: 'action-camera-4k',
    sku: 'CM-CAM-001',
    description: 'Waterproof action camera with 4K video recording. Wide-angle lens and image stabilization. Perfect for adventures.',
    price: 4999,
    sale_price: 3999,
    stock: 45,
    low_stock_threshold: 5,
    is_active: true,
    is_approved: true,
    is_featured: true,
    rating_avg: 4.6,
    rating_count: 38,
    sold_count: 87,
    created_at: '2024-04-05T00:00:00Z',
    images: [{ id: 'img-12', product_id: 'prod-12', url: 'https://d64gsuwffb70l.cloudfront.net/6940c88843d0ae71cff67288_1765853666174_7d73c0ae.png', is_primary: true, sort_order: 0 }],
  },
];

// Helper functions
export const getProductsByCategory = (categorySlug: string): Product[] => {
  const category = sampleCategories.find(c => c.slug === categorySlug);
  if (!category) return [];
  
  // Get subcategory IDs if this is a parent category
  const subcategoryIds = sampleCategories
    .filter(c => c.parent_id === category.id)
    .map(c => c.id);
  
  const categoryIds = [category.id, ...subcategoryIds];
  
  return sampleProducts.filter(p => 
    p.category_id && categoryIds.includes(p.category_id)
  );
};

export const getProductsByStore = (storeSlug: string): Product[] => {
  const store = sampleStores.find(s => s.slug === storeSlug);
  if (!store) return [];
  return sampleProducts.filter(p => p.store_id === store.id);
};

export const getFeaturedProducts = (): Product[] => {
  return sampleProducts.filter(p => p.is_featured);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return sampleProducts.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description?.toLowerCase().includes(lowerQuery) ||
    p.store?.name.toLowerCase().includes(lowerQuery)
  );
};

export const getParentCategories = (): Category[] => {
  return sampleCategories.filter(c => !c.parent_id);
};

export const getCategoryWithChildren = (parentId: string): Category[] => {
  return sampleCategories.filter(c => c.parent_id === parentId);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
};
