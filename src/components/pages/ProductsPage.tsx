import React, { useState, useMemo } from 'react';
import { Filter, Grid, List, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { Product } from '@/types/marketplace';
import {
  sampleProducts,
  sampleCategories,
  getParentCategories,
  getCategoryWithChildren,
  formatPrice,
} from '@/data/sampleData';

interface ProductsPageProps {
  initialCategory?: string;
  searchQuery?: string;
  onViewProduct?: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory,
  searchQuery,
  onViewProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory || null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [ratingFilter, setRatingFilter] = useState<number>(0);

  const parentCategories = getParentCategories();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...sampleProducts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query) ||
          p.store?.name.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      const category = sampleCategories.find((c) => c.slug === selectedCategory);
      if (category) {
        const subcategoryIds = sampleCategories
          .filter((c) => c.parent_id === category.id)
          .map((c) => c.id);
        const categoryIds = [category.id, ...subcategoryIds];
        products = products.filter((p) => p.category_id && categoryIds.includes(p.category_id));
      }
    }

    // Price filter
    products = products.filter((p) => {
      const price = p.sale_price || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Rating filter
    if (ratingFilter > 0) {
      products = products.filter((p) => p.rating_avg >= ratingFilter);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => (a.sale_price || a.price) - (b.sale_price || b.price));
        break;
      case 'price-high':
        products.sort((a, b) => (b.sale_price || b.price) - (a.sale_price || a.price));
        break;
      case 'rating':
        products.sort((a, b) => b.rating_avg - a.rating_avg);
        break;
      case 'newest':
        products.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'popular':
      default:
        products.sort((a, b) => b.sold_count - a.sold_count);
    }

    return products;
  }, [selectedCategory, priceRange, sortBy, ratingFilter, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory(null);
    setPriceRange([0, 100000]);
    setRatingFilter(0);
    setSortBy('popular');
  };

  const hasActiveFilters = selectedCategory || priceRange[0] > 0 || priceRange[1] < 100000 || ratingFilter > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {searchQuery ? `Search Results for "${searchQuery}"` : selectedCategory ? sampleCategories.find(c => c.slug === selectedCategory)?.name || 'Products' : 'All Products'}
            </h1>
            <p className="text-gray-500">{filteredProducts.length} products found</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border rounded-lg"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {/* Sort Dropdown */}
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

            {/* View Mode */}
            <div className="hidden md:flex items-center bg-white border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <aside
            className={`${
              showFilters ? 'fixed inset-0 z-50 bg-black/50' : 'hidden'
            } md:block md:relative md:bg-transparent md:z-auto`}
          >
            <div
              className={`${
                showFilters ? 'fixed right-0 top-0 h-full w-80 bg-white shadow-xl' : ''
              } md:relative md:w-64 md:shadow-none`}
            >
              {/* Mobile Close Button */}
              {showFilters && (
                <div className="flex items-center justify-between p-4 border-b md:hidden">
                  <h3 className="font-bold">Filters</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="p-4 md:p-0 space-y-6 overflow-y-auto max-h-[calc(100vh-60px)] md:max-h-none">
                {/* Clear Filters */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="w-full py-2 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}

                {/* Categories */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-gray-800 mb-3">Categories</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        !selectedCategory ? 'bg-orange-50 text-orange-600 font-medium' : 'hover:bg-gray-50'
                      }`}
                    >
                      All Categories
                    </button>
                    {parentCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.slug)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === category.slug
                            ? 'bg-orange-50 text-orange-600 font-medium'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        placeholder="Min"
                        className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        placeholder="Max"
                        className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        [0, 500],
                        [500, 1000],
                        [1000, 5000],
                        [5000, 10000],
                      ].map(([min, max]) => (
                        <button
                          key={`${min}-${max}`}
                          onClick={() => setPriceRange([min, max])}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            priceRange[0] === min && priceRange[1] === max
                              ? 'bg-orange-500 text-white border-orange-500'
                              : 'hover:border-orange-500 hover:text-orange-500'
                          }`}
                        >
                          {formatPrice(min)} - {formatPrice(max)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-gray-800 mb-3">Rating</h3>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setRatingFilter(ratingFilter === rating ? 0 : rating)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                          ratingFilter === rating ? 'bg-orange-50 text-orange-600' : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span>& Up</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Apply Button */}
              {showFilters && (
                <div className="p-4 border-t md:hidden">
                  <button
                    onClick={() => setShowFilters(false)}
                    className="w-full py-3 bg-orange-500 text-white font-bold rounded-xl"
                  >
                    Apply Filters
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onViewProduct={onViewProduct} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => onViewProduct?.(product)}
                    className="flex gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                  >
                    <img
                      src={product.images?.[0]?.url}
                      alt={product.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">{product.description}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg font-bold text-orange-600">
                          {formatPrice(product.sale_price || product.price)}
                        </span>
                        {product.sale_price && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.price)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{product.rating_avg} rating</span>
                        <span>{product.sold_count} sold</span>
                        <span>{product.store?.name}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
