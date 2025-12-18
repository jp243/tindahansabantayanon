import React, { useState } from 'react';
import { Star, MapPin, Phone, Mail, Users, Package, ChevronDown, Grid, List } from 'lucide-react';
import { Store, Product } from '@/types/marketplace';
import { ProductCard } from '@/components/ui/ProductCard';
import { sampleStores, sampleProducts, formatPrice } from '@/data/sampleData';

interface StorePageProps {
  storeSlug: string;
  onViewProduct?: (product: Product) => void;
  onBack?: () => void;
}

export const StorePage: React.FC<StorePageProps> = ({ storeSlug, onViewProduct, onBack }) => {
  const [sortBy, setSortBy] = useState('popular');
  const [isFollowing, setIsFollowing] = useState(false);

  const store = sampleStores.find((s) => s.slug === storeSlug);
  const products = sampleProducts.filter((p) => p.store_id === store?.id);

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Store not found</h2>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return (a.sale_price || a.price) - (b.sale_price || b.price);
      case 'price-high':
        return (b.sale_price || b.price) - (a.sale_price || a.price);
      case 'newest':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case 'rating':
        return b.rating_avg - a.rating_avg;
      default:
        return b.sold_count - a.sold_count;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Store Header */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-orange-400 to-orange-600 overflow-hidden">
          {store.cover_url && (
            <img
              src={store.cover_url}
              alt={store.name}
              className="w-full h-full object-cover opacity-50"
            />
          )}
        </div>

        {/* Store Info Card */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg -mt-20 relative z-10 p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Logo */}
              <div className="flex-shrink-0">
                <img
                  src={store.logo_url}
                  alt={store.name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover border-4 border-white shadow-lg mx-auto md:mx-0"
                />
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{store.name}</h1>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-yellow-700">{store.rating_avg}</span>
                    </div>
                    <span className="text-sm text-gray-500">({store.rating_count} reviews)</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 max-w-2xl">{store.description}</p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{store.city}, {store.province}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package className="w-4 h-4" />
                    <span>{products.length} Products</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{Math.floor(Math.random() * 1000) + 500} Followers</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 md:items-end">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-6 py-2.5 rounded-xl font-semibold transition-colors ${
                    isFollowing
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-orange-500 text-white hover:bg-orange-600'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow Store'}
                </button>
                <button className="px-6 py-2.5 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                  Contact Seller
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">All Products ({products.length})</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 bg-white border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {sortedProducts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No products yet</h3>
            <p className="text-gray-500">This store hasn't added any products.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} onViewProduct={onViewProduct} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
