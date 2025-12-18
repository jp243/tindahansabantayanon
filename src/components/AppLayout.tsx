import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { HomePage } from '@/components/pages/HomePage';
import { ProductsPage } from '@/components/pages/ProductsPage';
import { ProductDetailPage } from '@/components/pages/ProductDetailPage';
import { CheckoutPage } from '@/components/pages/CheckoutPage';
import { OrderSuccessPage } from '@/components/pages/OrderSuccessPage';
import { VendorDashboard } from '@/components/pages/VendorDashboard';
import { AdminDashboard } from '@/components/pages/AdminDashboard';
import { StorePage } from '@/components/pages/StorePage';
import { Product } from '@/types/marketplace';
import { sampleProducts } from '@/data/sampleData';
import { useAuthStore } from '@/store/authStore';

type ViewType =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'checkout'
  | 'order-success'
  | 'vendor'
  | 'admin'
  | 'store'
  | 'orders'
  | 'wishlist';

export default function AppLayout() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [orderId, setOrderId] = useState<string>('');

  const { user } = useAuthStore();

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo(0, 0);
  };

  const handleViewCategory = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setCurrentView('products');
    window.scrollTo(0, 0);
  };

  const handleViewStore = (storeSlug: string) => {
    setSelectedStore(storeSlug);
    setCurrentView('store');
    window.scrollTo(0, 0);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentView('products');
    window.scrollTo(0, 0);
  };

  const handleViewChange = (view: string) => {
    // Handle product detail view
    if (view.startsWith('product-')) {
      const productId = view.replace('product-', '');
      const product = sampleProducts.find((p) => p.id === productId);
      if (product) {
        handleViewProduct(product);
        return;
      }
    }

    setCurrentView(view as ViewType);
    setSelectedCategory(null);
    setSearchQuery('');
    window.scrollTo(0, 0);
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
    window.scrollTo(0, 0);
  };

  const handleOrderSuccess = (newOrderId: string) => {
    setOrderId(newOrderId);
    setCurrentView('order-success');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView('home');
    setSelectedProduct(null);
    setSelectedCategory(null);
    setSelectedStore(null);
    setSearchQuery('');
    window.scrollTo(0, 0);
  };

  // Render vendor dashboard
  if (currentView === 'vendor' && user?.role === 'vendor') {
    return <VendorDashboard onBack={handleBack} />;
  }

  // Render admin dashboard
  if (currentView === 'admin' && user?.role === 'admin') {
    return <AdminDashboard onBack={handleBack} />;
  }

  // Render order success page
  if (currentView === 'order-success') {
    return (
      <OrderSuccessPage
        orderId={orderId}
        onContinueShopping={handleBack}
        onViewOrders={() => setCurrentView('orders')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        onCategorySelect={handleViewCategory}
        onViewChange={handleViewChange}
        currentView={currentView}
      />

      {/* Cart Drawer */}
      <CartDrawer onCheckout={handleCheckout} />

      {/* Main Content */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onViewProduct={handleViewProduct}
            onViewCategory={handleViewCategory}
            onViewStore={handleViewStore}
            onViewAllProducts={() => setCurrentView('products')}
          />
        )}

        {currentView === 'products' && (
          <ProductsPage
            initialCategory={selectedCategory || undefined}
            searchQuery={searchQuery}
            onViewProduct={handleViewProduct}
          />
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onViewProduct={handleViewProduct}
            onViewStore={handleViewStore}
            onBack={handleBack}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage onSuccess={handleOrderSuccess} onBack={handleBack} />
        )}

        {currentView === 'store' && selectedStore && (
          <StorePage
            storeSlug={selectedStore}
            onViewProduct={handleViewProduct}
            onBack={handleBack}
          />
        )}

        {currentView === 'orders' && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h1>
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No orders yet</h3>
              <p className="text-gray-500 mb-4">Start shopping to see your orders here</p>
              <button
                onClick={handleBack}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          </div>
        )}

        {currentView === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Wishlist</h1>
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-500 mb-4">Save items you love by clicking the heart icon</p>
              <button
                onClick={handleBack}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                Explore Products
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer - Only show on certain pages */}
      {['home', 'products', 'product-detail', 'store', 'orders', 'wishlist'].includes(currentView) && (
        <Footer />
      )}
    </div>
  );
}
