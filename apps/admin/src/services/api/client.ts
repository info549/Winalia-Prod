/**
 * API Client
 * Placeholder for future backend integration
 */

interface ApiResponse<T> {
  data: T;
  status: number;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    // TODO: Replace with actual fetch call when backend is ready
    throw new Error('API client not implemented - using mock data');
  }

  async post<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    // TODO: Replace with actual fetch call when backend is ready
    throw new Error('API client not implemented - using mock data');
  }

  async put<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    // TODO: Replace with actual fetch call when backend is ready
    throw new Error('API client not implemented - using mock data');
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    // TODO: Replace with actual fetch call when backend is ready
    throw new Error('API client not implemented - using mock data');
  }
}

const apiClient = new ApiClient();

export default apiClient;