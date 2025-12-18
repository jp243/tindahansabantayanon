import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types/marketplace';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role?: 'customer' | 'vendor') => Promise<boolean>;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

// Demo users for testing
const demoUsers: Record<string, User & { password: string }> = {
  'admin@tindaph.com': {
    id: 'admin-001',
    role: 'admin',
    name: 'Admin User',
    email: 'admin@tindaph.com',
    password: 'admin123',
    status: 'active',
    created_at: new Date().toISOString(),
  },
  'vendor@islandgoods.ph': {
    id: 'vendor-001',
    role: 'vendor',
    name: 'Island Goods Vendor',
    email: 'vendor@islandgoods.ph',
    password: 'vendor123',
    status: 'active',
    created_at: new Date().toISOString(),
  },
  'customer@email.com': {
    id: 'customer-001',
    role: 'customer',
    name: 'Juan Dela Cruz',
    email: 'customer@email.com',
    password: 'customer123',
    phone: '+63 917 555 1234',
    status: 'active',
    created_at: new Date().toISOString(),
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      login: async (email, password) => {
        set({ isLoading: true });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const demoUser = demoUsers[email.toLowerCase()];
        if (demoUser && demoUser.password === password) {
          const { password: _, ...user } = demoUser;
          set({ user, isAuthenticated: true, isLoading: false });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },
      
      register: async (name, email, password, role = 'customer') => {
        set({ isLoading: true });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Check if email already exists
        if (demoUsers[email.toLowerCase()]) {
          set({ isLoading: false });
          return false;
        }
        
        // Create new user
        const newUser: User = {
          id: `user-${Date.now()}`,
          role,
          name,
          email,
          status: 'active',
          created_at: new Date().toISOString(),
        };
        
        set({ user: newUser, isAuthenticated: true, isLoading: false });
        return true;
      },
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'tindaph-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
