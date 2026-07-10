import axios from 'axios';
import { Platform } from 'react-native';
import Config from 'react-native-config';
import { tokenStorage } from './storage';

const getBaseUrl = () => {
  if (Config.API_URL) {
    return Config.API_URL;
  }
  if (Platform.OS === 'ios') {
    return Config.API_URL_IOS || 'http://localhost:3000/api';
  } else {
    return Config.API_URL_ANDROID || 'http://10.0.2.2:3000/api';
  }
};

export const apiClient = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Extract Refresh Token & Normalize Errors
apiClient.interceptors.response.use(
  (response) => {
    // Axios header keys are lowercase
    const authToken = response.headers['set-auth-token'];
    if (authToken) {
      tokenStorage.setToken(authToken);
    }
    return response;
  },
  (error) => {
    let message = 'An unexpected error occurred';
    let status: number | undefined;

    if (error.response) {
      status = error.response.status;
      const payload = error.response.data;
      
      if (payload) {
        if (Array.isArray(payload.message)) {
          message = payload.message.join(', ');
        } else if (typeof payload.message === 'string') {
          message = payload.message;
        } else if (typeof payload.error === 'string') {
          message = payload.error;
        } else if (typeof payload === 'string') {
          message = payload;
        }
      }
      
      if (!message && error.response.statusText) {
        message = `Error ${error.response.status}: ${error.response.statusText}`;
      }
    } else if (error.request) {
      message = 'Network error. Please check your internet connection';
    } else if (error.message) {
      message = error.message;
    }

    const customError = new Error(message);
    (customError as any).status = status;
    (customError as any).originalError = error;

    return Promise.reject(customError);
  }
);
