import React, { createContext, useContext, useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { setAccessToken, setRefreshToken, getRefreshToken } from '@/lib/axios';
import { login as apiLogin, register as apiRegister, getProfile, logout as apiLogout, refreshToken, type LoginCredentials, type RegisterCredentials } from '@/services/api';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Check if user has valid refresh token on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          try {
            // Try to fetch user profile (this will trigger token refresh if needed)
            const profile = await getProfile();
            setUser(profile);
          } catch (error) {
            // If profile fetch fails, clear tokens
            setAccessToken(null);
            setRefreshToken(null);
          }
        }
      } catch (error) {
        console.warn('Error during auth initialization:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initAuth();
  }, []);

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: apiLogin,
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      setRefreshToken(data.refreshToken);
      setUser(data.user);
      navigate('/dashboard', { replace: true });
      toast.success('Login successful!');
    },
    onError: (error: Error) => {
      console.error('Login error:', error);
      toast.error(error.message || 'Login failed');
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: apiRegister,
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      setRefreshToken(data.refreshToken);
      setUser(data.user);
      navigate('/dashboard', { replace: true });
      toast.success('Registration successful!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Registration failed');
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: apiLogout,
    onSuccess: () => {
      setAccessToken(null);
      setRefreshToken(null);
      setUser(null);
      queryClient.clear();
      toast.success('Logged out successfully');
      navigate('/login');
    },
    onError: () => {
      // Even if server logout fails, clear local tokens
      setAccessToken(null);
      setRefreshToken(null);
      setUser(null);
      queryClient.clear();
      navigate('/login');
    },
  });

  const login = async (credentials: LoginCredentials) => {
    await loginMutation.mutateAsync(credentials);
  };

  const register = async (credentials: RegisterCredentials) => {
    await registerMutation.mutateAsync(credentials);
  };

  const logout = async () => {
    await logoutMutation.mutateAsync();
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading: !isInitialized || loginMutation.isPending || registerMutation.isPending || logoutMutation.isPending,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
