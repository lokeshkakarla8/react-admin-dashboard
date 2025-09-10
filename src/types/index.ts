export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User';
  avatar: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive';
  description: string;
  createdAt: string;
  sales: number;
}

export interface Sale {
  id: number;
  date: string;
  amount: number;
  products: number;
  customers: number;
}

export interface Revenue {
  id: number;
  month: string;
  amount: number;
  growth: number;
}

export interface UserDemographic {
  id: number;
  ageGroup: string;
  count: number;
  percentage: number;
}

export interface ActivityLog {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  type: 'user' | 'product' | 'report';
  product?: string;
  target?: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  timestamp: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (role: string) => boolean;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}
