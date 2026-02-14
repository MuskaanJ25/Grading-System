import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

export interface ApiResponse<T> {
  data?: T;
  meta?: {
    count?: number;
    [key: string]: any;
  };
  message?: string;
}

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(' accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const api = {
  // Auth
  login: (userId: number, password: string) =>
    apiClient.post<ApiResponse<{ accessToken: string; user: any }>>('/auth/login', {
      user_id: userId,
      pswd: password,
    }),

  getMe: () => apiClient.get<ApiResponse<any>>('/users/me'),

  // Users
  getStudents: () => apiClient.get<ApiResponse<any[]>>('/users/students'),
  getProfessors: () => apiClient.get<ApiResponse<any[]>>('/users/professors'),
  getAdmins: () => apiClient.get<ApiResponse<any[]>>('/users/admins'),
  getUserById: (userId: number) => apiClient.get<ApiResponse<any>>(`/users/${userId}`),
  createUser: (data: any) => apiClient.post<ApiResponse<any>>('/users', data),
  deleteUser: (userId: number) => apiClient.delete(`/users/${userId}`),

  // Courses
  getCourses: () => apiClient.get<ApiResponse<any[]>>('/courses'),
  getCourseById: (courseId: string) => apiClient.get<ApiResponse<any>>(`/courses/${courseId}`),
  getCourseRating: (courseId: string) => apiClient.get<ApiResponse<any>>(`/courses/${courseId}/rating`),
  createCourse: (data: any) => apiClient.post<ApiResponse<any>>('/courses', data),
  deleteCourse: (courseId: string) => apiClient.delete(`/courses/${courseId}`),

  // Students
  getGrades: (userId: number) => apiClient.get<ApiResponse<any[]>>(`/students/${userId}/grades`),
  assignGrade: (data: any) => apiClient.patch<ApiResponse<any>>('/students/grades', data),
  rateCourse: (data: any) => apiClient.patch<ApiResponse<any>>('/students/ratings', data),
  registerCourse: (data: any) => apiClient.put<ApiResponse<any>>('/students/courses', data),
  unregisterCourse: (data: any) => apiClient.delete<ApiResponse<any>>('/students/courses', { data }),

  // Health
  health: () => apiClient.get('/health'),
};

export default apiClient;