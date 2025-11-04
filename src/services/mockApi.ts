/**
 * Mock API Service
 * 
 * This simulates a real backend API for demonstration purposes.
 * In production, replace these functions with actual API calls.
 */

// Simulated user database
const MOCK_USER = {
  id: '1',
  email: 'demo@example.com',
  password: 'password123', // In real app, this would be hashed
  name: 'Demo User',
  role: 'user',
};

// Simulated delay to mimic network requests
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate mock JWT tokens
const generateToken = (type: 'access' | 'refresh') => {
  const prefix = type === 'access' ? 'access' : 'refresh';
  return `${prefix}_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

/**
 * Mock Login API
 */
export const mockLogin = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  await delay(800); // Simulate network delay

  if (credentials.email === MOCK_USER.email && credentials.password === MOCK_USER.password) {
    return {
      accessToken: generateToken('access'),
      refreshToken: generateToken('refresh'),
      user: {
        id: MOCK_USER.id,
        email: MOCK_USER.email,
        name: MOCK_USER.name,
        role: MOCK_USER.role,
      },
    };
  }

  throw new Error('Invalid email or password');
};

/**
 * Mock Refresh Token API
 */
export const mockRefreshToken = async (refreshToken: string): Promise<RefreshResponse> => {
  await delay(500);

  // Simulate validation (in real app, verify the refresh token)
  if (refreshToken.startsWith('refresh_token_')) {
    return {
      accessToken: generateToken('access'),
      refreshToken: generateToken('refresh'),
    };
  }

  throw new Error('Invalid refresh token');
};

/**
 * Mock Get User Profile (Protected Endpoint)
 */
export const mockGetProfile = async (): Promise<UserProfile> => {
  await delay(600);

  // In real app, this would verify the access token and return user data
  return {
    id: MOCK_USER.id,
    email: MOCK_USER.email,
    name: MOCK_USER.name,
    role: MOCK_USER.role,
    createdAt: '2024-01-15T10:30:00Z',
  };
};

/**
 * Mock Logout API
 */
export const mockLogout = async (): Promise<void> => {
  await delay(400);
  // In real app, this would invalidate the refresh token on the server
  return;
};
