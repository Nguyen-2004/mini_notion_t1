import React, { createContext, useReducer, useEffect } from 'react';
import { setAuthToken } from '../services/api';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'USER_LOADED':
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        user: action.payload,
      };
    case 'REGISTER_SUCCESS':
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        ...action.payload,
        isAuthenticated: true,
        loading: false,
      };
    case 'AUTH_ERROR':
      localStorage.removeItem('token');
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: false,
        user: null,
        error: action.payload, // Chỉ set error khi có lỗi thật
      };
    case 'LOADING_DONE': // ← THÊM MỚI
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null,
    error: null,
  };

  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user
// SỬA useEffect
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthToken(token);
      dispatch({ type: 'USER_LOADED', payload: { id: 'user123' } });
    } else {
      dispatch({ type: 'LOADING_DONE' }); // ← Không dispatch AUTH_ERROR
    }
  }, []);

  // Register user
  // Register user
const register = async (formData) => {
    try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (!res.ok) {
        const errorMsg = data.msg || 'Đăng ký thất bại';
        dispatch({ type: 'AUTH_ERROR', payload: errorMsg });
        throw new Error(errorMsg); // ← Quan trọng: ném lỗi
        }

        dispatch({ type: 'REGISTER_SUCCESS', payload: data });
        return { data }; // ← Quan trọng: trả về để component dùng

    } catch (err) {
        const errorMsg = err.message || 'Lỗi kết nối server';
        dispatch({ type: 'AUTH_ERROR', payload: errorMsg });
        throw err; // ← Quan trọng: ném lỗi ra ngoài
    }
    };

  // Login user
  const login = async (formData) => {
    try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (!res.ok) {
        throw new Error(data.msg || 'Đăng nhập thất bại');
        }

        dispatch({ type: 'LOGIN_SUCCESS', payload: data });
        return { data };
    } catch (err) {
        const errorMsg = err.message || 'Lở mạng hoặc server';
        dispatch({ type: 'AUTH_ERROR', payload: errorMsg });
        throw err;
    }
    };  

  // Logout
  const logout = () => dispatch({ type: 'LOGOUT' });

  // Clear errors
  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  return (
    <AuthContext.Provider
      value={{
        ...state,
        register,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;