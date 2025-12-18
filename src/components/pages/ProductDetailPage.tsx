import React, { useState } from 'react';
import {
  Star,
  Heart,
  Share2,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  Store,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { Product } from '@/types/marketplace';
import { useCartStore } from '@/store/cartStore';
import { ProductCard } from '@/components/ui/ProductCard';
import { sampleProducts, formatPrice } from '@/data/sampleData';

interface ProductDetailPageProps {
  product: Product;
  onViewProduct?: (product: Product) => void;
  onViewStore?: (storeSlug: string) => void;
  onBack?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onViewProduct,
  onViewStore,
  onBack,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  const { addItem, openCart } = useCartStore();

  const images = product.images || [];
  const variants = product.variants || [];
  const hasDiscount = product.sale_price && product.sale_price < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.sale_price!) / product.price) * 100)
    : 0;

  // Get related products from same store or category
  const relatedProducts = sampleProducts
    .filter((p) => p.id !== product.id && (p.store_id === product.store_id || p.category_id === product.category_id))
    .slice(0, 4);

  const handleAddToCart = () => {
    const variant = variants.find((v) => v.id === selectedVariant);
    addItem(product, quantity, variant || undefined);
    openCart();
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Navigate to checkout
  };

  const currentPrice = product.sale_price || product.price;
  const selectedVariantData = variants.find((v) => v.id === selectedVariant);
  const finalPrice = currentPrice + (selectedVariantData?.additional_price || 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <button onClick={onBack} className="hover:text-orange-600">
            Home
          </button>
          <ChevronRight className="w-4 h-4" />
          <span className="hover:text-orange-600 cursor-pointer">Products</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-800 truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={images[selectedImage]?.url || images[0]?.url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {hasDiscount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{discountPercent}% OFF
                  </div>
                )}
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-orange-500' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img src={image.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Store */}
              {product.store && (
                <button
                  onClick={() => onViewStore?.(product.store!.slug)}
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600 transition-colors"
                >
                  <Store className="w-4 h-4" />
                  <span>{product.store.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{product.name}</h1>

              {/* Rating & Sales */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating_avg) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating_avg} ({product.rating_count} reviews)
                  </span>
                </div>
                <span className="text-sm text-gray-400">|</span>
                <span className="text-sm text-gray-600">{product.sold_count} sold</span>
                <button className="ml-auto p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Share2 className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Price */}
              <div className="bg-orange-50 rounded-xl p-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-orange-600">{formatPrice(finalPrice)}</span>
                  {hasDiscount && (
                    <>
                      <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded">
                        -{discountPercent}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Variants */}
              {variants.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">
                    {variants[0]?.name}: <span className="text-orange-600">{selectedVariantData?.value || 'Select'}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        disabled={variant.stock === 0}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedVariant === variant.id
                            ? 'border-orange-500 bg-orange-50 text-orange-600'
                            : variant.stock === 0
                            ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'border-gray-200 hover:border-orange-500'
                        }`}
                      >
                        {variant.value}
                        {variant.additional_price > 0 && (
                          <span className="text-xs ml-1">(+{formatPrice(variant.additional_price)})</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-500">{product.stock} available</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 py-3 border-2 border-orange-500 text-orange-500 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-orange-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="flex flex-col items-center text-center">
                  <Truck className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-xs text-gray-600">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Shield className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-xs text-gray-600">Secure Payment</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <RotateCcw className="w-6 h-6 text-orange-500 mb-2" />
                  <span className="text-xs text-gray-600">7-Day Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Store Info */}
          {product.store && (
            <div className="border-t p-6">
              <div className="flex items-center gap-4">
                <img
                  src={product.store.logo_url}
                  alt={product.store.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{product.store.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {product.store.rating_avg} ({product.store.rating_count})
                    </span>
                    <span>{product.store.city}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onViewStore?.(product.store!.slug)}
                    className="px-6 py-2 border border-orange-500 text-orange-500 rounded-lg font-medium hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    Visit Store
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="border-t">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'description'
                    ? 'text-orange-600 border-b-2 border-orange-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'reviews'
                    ? 'text-orange-600 border-b-2 border-orange-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Reviews ({product.rating_count})
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'description' ? (
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-gray-500">
                      <strong>SKU:</strong> {product.sku}
                    </p>
                    <p className="text-sm text-gray-500">
                      <strong>Stock:</strong> {product.stock} units
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Rating Summary */}
                  <div className="flex items-center gap-8 p-4 bg-orange-50 rounded-xl">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-600">{product.rating_avg}</div>
                      <div className="flex items-center justify-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating_avg) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{product.rating_count} reviews</p>
                    </div>
                  </div>

                  {/* Sample Reviews */}
                  <div className="space-y-4">
                    {[
                      { name: 'Maria S.', rating: 5, comment: 'Excellent quality! Fast delivery and exactly as described.', date: '2 days ago' },
                      { name: 'Juan D.', rating: 4, comment: 'Good product, worth the price. Will buy again.', date: '1 week ago' },
                    ].map((review, index) => (
                      <div key={index} className="border-b pb-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                            <span className="font-semibold text-orange-600">{review.name[0]}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{review.name}</p>
                            <div className="flex items-center gap-2">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-gray-400">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onViewProduct={onViewProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
