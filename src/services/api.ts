export const API_BASE_URL = "http://localhost:3002";

export class ApiService {
  private static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('authToken');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Users API
  static async getUsers(): Promise<any[]> {
    return this.request('/users');
  }

  static async getUser(id: number): Promise<any> {
    return this.request(`/users/${id}`);
  }

  static async createUser(user: Omit<any, 'id'>): Promise<any> {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }

  static async updateUser(id: number, user: Partial<any>): Promise<any> {
    return this.request(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(user),
    });
  }

  static async deleteUser(id: number): Promise<void> {
    return this.request(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  // Products API
  static async getProducts(): Promise<any[]> {
    return this.request('/products');
  }

  static async getProduct(id: number): Promise<any> {
    return this.request(`/products/${id}`);
  }

  static async createProduct(product: Omit<any, 'id'>): Promise<any> {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  static async updateProduct(id: number, product: Partial<any>): Promise<any> {
    return this.request(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(product),
    });
  }

  static async deleteProduct(id: number): Promise<void> {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Sales API
  static async getSales(): Promise<any[]> {
    return this.request('/sales');
  }

  // Revenue API
  static async getRevenue(): Promise<any[]> {
    return this.request('/revenue');
  }

  // User Demographics API
  static async getUserDemographics(): Promise<any[]> {
    return this.request('/userDemographics');
  }

  // Activity Log API
  static async getActivityLog(): Promise<any[]> {
    return this.request('/activityLog');
  }

  // Notifications API
  static async getNotifications(): Promise<any[]> {
    return this.request('/notifications');
  }

  static async markNotificationAsRead(id: number): Promise<any> {
    return this.request(`/notifications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ read: true }),
    });
  }

  // Dashboard Stats
  static async getDashboardStats(): Promise<{
    totalUsers: number;
    totalSales: number;
    totalRevenue: number;
    growthPercentage: number;
  }> {
    const [users, sales, revenue] = await Promise.all([
      this.getUsers(),
      this.getSales(),
      this.getRevenue()
    ]);

    const totalUsers = users.length;
    const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
    const totalRevenue = revenue.reduce((sum, rev) => sum + rev.amount, 0);
    
    // Calculate growth percentage (mock calculation)
    const currentMonth = revenue[revenue.length - 1];
    const previousMonth = revenue[revenue.length - 2];
    const growthPercentage = previousMonth 
      ? ((currentMonth.amount - previousMonth.amount) / previousMonth.amount) * 100 
      : 0;

    return {
      totalUsers,
      totalSales,
      totalRevenue,
      growthPercentage: Math.round(growthPercentage * 100) / 100
    };
  }
}
