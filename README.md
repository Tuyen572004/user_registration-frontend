# JWT Authentication Demo - React Application

A production-ready React authentication system demonstrating JWT access and refresh token implementation with Axios interceptors, React Query, and React Hook Form.

## 🚀 Live Demo

**URL**: [Your deployment URL here]

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `password123`

## ✨ Features

### Authentication Flow
- ✅ **JWT Access Tokens** - Stored in memory for secure API requests
- ✅ **Refresh Tokens** - Stored in localStorage for session persistence
- ✅ **Automatic Token Refresh** - Axios interceptors handle 401 errors and refresh tokens automatically
- ✅ **Protected Routes** - Route guards prevent unauthorized access
- ✅ **Form Validation** - React Hook Form with Zod schema validation

### Technical Implementation
- ✅ **Axios Interceptors** - Automatic token attachment and refresh logic
- ✅ **React Query** - Server state management for auth and data fetching
- ✅ **React Hook Form** - Form handling with validation
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS** - Modern, responsive design
- ✅ **shadcn/ui** - Beautiful, accessible components

## 🏗️ Architecture

### Token Management
```typescript
// Access Token: In-memory storage
let accessToken: string | null = null;

// Refresh Token: localStorage
localStorage.setItem('refreshToken', token);
```

### Axios Interceptor Flow
1. **Request Interceptor** - Attaches access token to all requests
2. **Response Interceptor** - Catches 401 errors
3. **Token Refresh** - Uses refresh token to get new access token
4. **Retry Request** - Retries failed request with new token
5. **Logout on Failure** - Redirects to login if refresh fails

### React Query Integration
- **useMutation** - Login and logout actions
- **useQuery** - Protected data fetching
- **Cache Management** - Automatic invalidation on auth state changes

## 📦 Installation

### Prerequisites
- Node.js 18+ (with npm or bun)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open in browser**
   ```
   http://localhost:8080
   ```

## 🎯 Usage

### Login Flow
1. Navigate to `/login`
2. Enter demo credentials or test validation
3. On success, tokens are stored and user is redirected to dashboard
4. Access token is attached to all subsequent API requests

### Token Refresh
- When access token expires (401 error)
- Refresh token is automatically used
- New tokens are obtained seamlessly
- Failed requests are retried with new token

### Logout
- Clears all tokens (access and refresh)
- Invalidates React Query cache
- Redirects to login page

## 🔧 Mock API

This demo uses a mock API service (`src/services/mockApi.ts`) for demonstration. 

### Available Endpoints
- `POST /auth/login` - User authentication
- `POST /auth/refresh` - Token refresh
- `GET /api/profile` - Get user profile (protected)
- `POST /auth/logout` - Logout user

### Connecting Real Backend
Replace mock functions in `src/services/mockApi.ts` with actual API calls:

```typescript
// Before (Mock)
export const mockLogin = async (credentials) => { /* ... */ }

// After (Real API)
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
}
```

Update API base URL in `src/lib/axios.ts`:
```typescript
const API_BASE_URL = 'https://your-api.com';
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   └── ProtectedRoute.tsx
├── contexts/
│   └── AuthContext.tsx  # Authentication state management
├── lib/
│   ├── axios.ts         # Axios instance with interceptors
│   └── utils.ts
├── pages/
│   ├── Login.tsx        # Login page with React Hook Form
│   ├── Dashboard.tsx    # Protected dashboard
│   └── NotFound.tsx
├── services/
│   └── mockApi.ts       # Mock API service
└── App.tsx              # Route configuration
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
bun run build
```

### Deploy to Hosting Platforms

#### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

#### Vercel
1. Import project from GitHub
2. Framework preset: Vite
3. Build command: Auto-detected
4. Output directory: `dist`

#### GitHub Pages
```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 🔒 Security Best Practices

✅ **Access tokens in memory** - Prevents XSS attacks from stealing tokens
✅ **Refresh tokens in localStorage** - Allows session persistence
✅ **HTTPS only** - Always use HTTPS in production
✅ **Input validation** - Zod schema validation on all forms
✅ **Error handling** - Graceful error messages without exposing internals

### Production Recommendations
- Use HttpOnly cookies for refresh tokens (more secure than localStorage)
- Implement CSRF protection
- Add rate limiting on login endpoint
- Use short-lived access tokens (5-15 minutes)
- Use longer-lived refresh tokens (7-30 days)
- Rotate refresh tokens on each use

## 🧪 Testing the Flow

1. **Login** - Use demo credentials
2. **View Dashboard** - See protected data fetched with access token
3. **Simulate Token Expiry** - Wait or manually expire token
4. **Auto-Refresh** - Watch as failed request automatically refreshes token
5. **Logout** - All tokens cleared, redirected to login

## 📚 Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library

## 🎓 Learning Resources

- [JWT.io](https://jwt.io/) - Learn about JSON Web Tokens
- [React Query Docs](https://tanstack.com/query/latest) - Server state management
- [Axios Interceptors](https://axios-http.com/docs/interceptors) - Request/response interception
- [React Hook Form](https://react-hook-form.com/) - Form validation

## 📝 Assignment Criteria Checklist

- ✅ Authentication flow with login/logout
- ✅ Access and refresh token management
- ✅ Axios instance with interceptors
- ✅ Automatic token refresh on 401
- ✅ React Query for mutations and queries
- ✅ React Hook Form with validation
- ✅ Protected routes
- ✅ Error handling
- ✅ Public hosting ready
- ✅ Clean, modular code structure

## 🤝 Contributing

This is a demo project for educational purposes. Feel free to fork and modify for your own learning.

## 📄 License

MIT License - Feel free to use this code for learning and projects.

---

**Note**: This demo uses a mock API. For production use, connect to a real backend API and implement proper security measures including HTTPS, secure token storage, and CSRF protection.
