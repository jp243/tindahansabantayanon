import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  Store,
  Package,
  Heart,
  LogOut,
  Settings,
  LayoutDashboard,
  Bell,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { AuthModal } from '@/components/ui/AuthModal';
import { getParentCategories, searchProducts, sampleProducts } from '@/data/sampleData';

interface HeaderProps {
  onSearch?: (query: string) => void;
  onCategorySelect?: (categorySlug: string) => void;
  onViewChange?: (view: string) => void;
  currentView?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  onCategorySelect,
  onViewChange,
  currentView,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof sampleProducts>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const { items, openCart, getItemCount } = useCartStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const categories = getParentCategories();
  const itemCount = getItemCount();

  // Handle search
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const results = searchProducts(searchQuery).slice(0, 5);
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchResults(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
      setShowSearchResults(false);
    }
  };

  const openLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white shadow-sm">
        {/* Top Bar */}
        <div className="bg-orange-500 text-white text-xs py-1.5">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <p>Free shipping on orders over ₱999!</p>
            <div className="hidden sm:flex items-center gap-4">
              <button
                onClick={() => onViewChange?.('vendor-register')}
                className="hover:underline"
              >
                Sell on TindaPH
              </button>
              <span>|</span>
              <span>Help Center</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <button
              onClick={() => onViewChange?.('home')}
              className="flex items-center gap-2 flex-shrink-0"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800 hidden sm:block">
                Tinda<span className="text-orange-500">PH</span>
              </span>
            </button>

            {/* Search Bar */}
            <div ref={searchRef} className="flex-1 max-w-2xl relative">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, stores, and more..."
                    className="w-full pl-12 pr-4 py-2.5 bg-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                  />
                </div>
              </form>

              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border overflow-hidden z-50">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => {
                        onViewChange?.(`product-${product.id}`);
                        setShowSearchResults(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left"
                    >
                      <img
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 truncate">{product.name}</p>
                        <p className="text-sm text-orange-600">₱{product.sale_price || product.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              {isAuthenticated && (
                <button className="relative p-2 hover:bg-gray-100 rounded-lg hidden sm:block">
                  <Bell className="w-6 h-6 text-gray-600" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
              )}

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2 hover:bg-gray-100 rounded-lg"
              >
                <ShoppingCart className="w-6 h-6 text-gray-600" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              {isAuthenticated ? (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="hidden md:block text-sm font-medium text-gray-700 max-w-[100px] truncate">
                      {user?.name}
                    </span>
                    <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border overflow-hidden z-50">
                      <div className="p-3 border-b bg-gray-50">
                        <p className="font-semibold text-gray-800">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                        <span className="inline-block mt-1 text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full capitalize">
                          {user?.role}
                        </span>
                      </div>
                      
                      <div className="py-2">
                        {user?.role === 'admin' && (
                          <button
                            onClick={() => {
                              onViewChange?.('admin');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left"
                          >
                            <LayoutDashboard className="w-4 h-4 text-gray-500" />
                            <span className="text-sm">Admin Dashboard</span>
                          </button>
                        )}
                        
                        {user?.role === 'vendor' && (
                          <button
                            onClick={() => {
                              onViewChange?.('vendor');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left"
                          >
                            <Store className="w-4 h-4 text-gray-500" />
                            <span className="text-sm">Vendor Dashboard</span>
                          </button>
                        )}
                        
                        <button
                          onClick={() => {
                            onViewChange?.('orders');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left"
                        >
                          <Package className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">My Orders</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            onViewChange?.('wishlist');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left"
                        >
                          <Heart className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">Wishlist</span>
                        </button>
                        
                        <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left">
                          <Settings className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">Settings</span>
                        </button>
                      </div>
                      
                      <div className="border-t py-2">
                        <button
                          onClick={() => {
                            logout();
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-50 text-red-600 text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={openLogin}
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors hidden sm:block"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={openRegister}
                    className="px-4 py-2 text-sm font-medium bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="border-t hidden lg:block">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-6 py-2">
              <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors">
                <Menu className="w-4 h-4" />
                All Categories
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {categories.slice(0, 7).map((category) => (
                <button
                  key={category.id}
                  onClick={() => onCategorySelect?.(category.slug)}
                  className="text-sm text-gray-600 hover:text-orange-600 transition-colors whitespace-nowrap"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden border-t bg-white">
            <div className="p-4 space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    onCategorySelect?.(category.slug);
                    setShowMobileMenu(false);
                  }}
                  className="w-full text-left py-2 px-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </>
  );
};
