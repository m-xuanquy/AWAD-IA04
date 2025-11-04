import axiosInstance, { setAccessToken, setRefreshToken } from '@/lib/axios';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
}

export const authApi = {
  login: async (data: LoginData) => {
    const response = await axiosInstance.post('/auth/login', data);
    const { accessToken, refreshToken, user } = response.data;
    
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);

    return { user, accessToken, refreshToken };
  },

  logout: async () => {
    try {
      await axiosInstance.post('/auth/logout');
    } finally {
      setAccessToken(null);
      setRefreshToken(null);
    }
  },

  register: async (data: RegisterData) => {
    const response = await axiosInstance.post('/user/register', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await axiosInstance.get('/user/profile');
    return response.data;
  },
};
