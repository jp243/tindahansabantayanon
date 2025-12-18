import React from 'react';
import { ChevronRight, Star, TrendingUp, Zap, Clock, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { Product, Category } from '@/types/marketplace';
import {
  sampleProducts,
  sampleStores,
  sampleBanners,
  getParentCategories,
  getFeaturedProducts,
  formatPrice,
} from '@/data/sampleData';

interface HomePageProps {
  onViewProduct?: (product: Product) => void;
  onViewCategory?: (categorySlug: string) => void;
  onViewStore?: (storeSlug: string) => void;
  onViewAllProducts?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onViewProduct,
  onViewCategory,
  onViewStore,
  onViewAllProducts,
}) => {
  const categories = getParentCategories();
  const featuredProducts = getFeaturedProducts();
  const trendingProducts = [...sampleProducts].sort((a, b) => b.sold_count - a.sold_count).slice(0, 8);
  const newArrivals = [...sampleProducts].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 4);

  // Category icons mapping
  const categoryIcons: Record<string, string> = {
    fashion: '👕',
    electronics: '📱',
    'home-living': '🏠',
    'beauty-health': '💄',
    'sports-outdoors': '⚽',
    groceries: '🛒',
    'toys-games': '🎮',
    automotive: '🚗',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
            <img
              src={sampleBanners[0]?.image_url}
              alt="Hero Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="px-8 md:px-12 max-w-xl">
                <span className="inline-block px-3 py-1 bg-orange-500 text-white text-sm font-semibold rounded-full mb-4">
                  Limited Time Offer
                </span>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                  Shop the Best Deals in the Philippines
                </h1>
                <p className="text-gray-200 mb-6 text-lg">
                  Discover thousands of products from local vendors with up to 50% off!
                </p>
                <button
                  onClick={onViewAllProducts}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl flex items-center gap-2 transition-colors"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Shop by Category</h2>
            <button className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onViewCategory?.(category.slug)}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 bg-orange-50 group-hover:bg-orange-100 rounded-full flex items-center justify-center text-2xl transition-colors">
                  {categoryIcons[category.slug] || '📦'}
                </div>
                <span className="text-sm font-medium text-gray-700 text-center line-clamp-1">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Deals */}
      <section className="py-8 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-yellow-300" />
              <h2 className="text-2xl font-bold text-white">Flash Deals</h2>
              <div className="flex items-center gap-2 ml-4">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white font-mono">23:59:59</span>
              </div>
            </div>
            <button
              onClick={onViewAllProducts}
              className="text-white hover:text-yellow-200 font-medium flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sampleProducts.filter(p => p.sale_price).slice(0, 6).map((product) => (
              <div
                key={product.id}
                onClick={() => onViewProduct?.(product)}
                className="bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              >
                <div className="relative aspect-square">
                  <img
                    src={product.images?.[0]?.url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{Math.round(((product.price - product.sale_price!) / product.price) * 100)}%
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-orange-600 font-bold">{formatPrice(product.sale_price!)}</span>
                    <span className="text-xs text-gray-400 line-through">{formatPrice(product.price)}</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 rounded-full"
                      style={{ width: `${Math.min((product.sold_count / 500) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{product.sold_count} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
            </div>
            <button
              onClick={onViewAllProducts}
              className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Stores */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Top Stores</h2>
            <button className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleStores.map((store) => (
              <div
                key={store.id}
                onClick={() => onViewStore?.(store.slug)}
                className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                <img
                  src={store.logo_url}
                  alt={store.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{store.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-1">{store.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{store.rating_avg}</span>
                      <span className="text-xs text-gray-400">({store.rating_count})</span>
                    </div>
                    <span className="text-xs text-gray-400">{store.city}</span>
                  </div>
                </div>
                <button className="px-4 py-2 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg font-medium transition-colors self-center">
                  Visit
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-800">Trending Now</h2>
            </div>
            <button
              onClick={onViewAllProducts}
              className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">New Arrivals</h2>
            <button
              onClick={onViewAllProducts}
              className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Selling on TindaPH</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of successful vendors and reach millions of customers across the Philippines.
              Low commission rates and dedicated seller support.
            </p>
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">
              Become a Seller
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
