# Domain Layer - Architecture Guide

This directory contains the business logic organized by domain using **Domain-Driven Design (DDD)** principles.

## 📁 Directory Structure

```
domain/
├── auth/                    # Authentication domain
│   ├── entities/           # Domain entities (types/interfaces)
│   ├── useCases/          # Business logic & React Query hooks
│   ├── services/          # API layer
│   ├── adapters/          # Data transformation layer
│   ├── __tests__/         # Unit tests for the domain
│   └── index.ts           # Public exports
│
├── wage/                   # Wage/Earnings domain
│   ├── entities/
│   ├── useCases/
│   ├── services/
│   ├── adapters/
│   ├── __tests__/
│   └── index.ts
│
└── README.md              # This file
```

## 🏗️ Domain Structure

Each domain follows this layered architecture:

### 1. **Entities** (`entities/`)
- Domain models and TypeScript types/interfaces
- Pure data structures without business logic
- Represents the core domain objects

**Example:**
```typescript
// entities/User.ts
export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  displayName: string;
  createdAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}
```

### 2. **Services** (`services/`)
- API communication layer
- HTTP requests to backend
- Raw API responses (no transformation)

**Example:**
```typescript
// services/authService.ts
export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
};
```

### 3. **Adapters** (`adapters/`)
- Data transformation layer
- Converts API responses to domain entities
- Maps domain entities to API request format
- Handles data normalization

**Example:**
```typescript
// adapters/authAdapter.ts
export const authAdapter = {
  toUser: (apiUser: ApiUser): User => ({
    id: apiUser.user_id,
    email: apiUser.email_address,
    displayName: apiUser.display_name,
    createdAt: new Date(apiUser.created_at),
  }),
};
```

### 4. **Use Cases** (`useCases/`)
- Business logic and orchestration
- React Query hooks (useQuery, useMutation)
- Combines services + adapters
- UI-ready data access layer

**Example:**
```typescript
// useCases/useLogin.ts
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials) => {
      const response = await authService.login(credentials);
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      // Store tokens, navigate, etc.
    },
  });
};
```

## 📚 Layer Responsibilities

| Layer | Responsibility | Dependencies |
|-------|---------------|--------------|
| **Entities** | Define domain models | None |
| **Services** | API communication | Entities (API types) |
| **Adapters** | Data transformation | Entities, Services |
| **Use Cases** | Business logic & React Query | All above layers |

## 🔄 Data Flow

```
UI Component
    ↓ (calls)
Use Case (React Query Hook)
    ↓ (uses)
Service (API call)
    ↓ (returns raw data)
Adapter (transforms data)
    ↓ (returns)
Domain Entity
    ↓ (consumed by)
UI Component
```

## 🎯 Best Practices

### ✅ DO:
- Keep entities pure (no dependencies)
- One service per API resource
- Use adapters for ALL external data
- Keep use cases focused (single responsibility)
- Export only what's needed from `index.ts`

### ❌ DON'T:
- Mix UI logic in use cases
- Put business logic in adapters
- Skip adapters and use raw API data
- Create circular dependencies

## 🔧 React Query Integration

### Queries (Data Fetching)
```typescript
export const useGetUser = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: async () => {
      const response = await userService.getById(userId);
      return userAdapter.toUser(response);
    },
  });
};
```

### Mutations (Data Modification)
```typescript
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      const payload = userAdapter.toApiUpdateRequest(data);
      const response = await userService.update(payload);
      return userAdapter.toUser(response);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};
```

## 📝 Naming Conventions

- **Entities**: PascalCase nouns (`User`, `Wage`, `Transaction`)
- **Services**: camelCase + "Service" suffix (`authService`, `wageService`)
- **Adapters**: camelCase + "Adapter" suffix (`authAdapter`, `wageAdapter`)
- **Use Cases**: "use" prefix + action (`useLogin`, `useGetWages`)

## 🚀 Creating a New Domain

1. Create domain folder: `domain/yourDomain/`
2. Add subdirectories: `entities/`, `services/`, `adapters/`, `useCases/`
3. Create `index.ts` for public exports
4. Follow the examples in `auth/` and `wage/` domains

## 📖 Example Domains

- **`auth/`** - Authentication & user management
- **`wage/`** - Wage/earnings management

Study these examples to understand the patterns!

## 🧪 Testing

Each domain includes a `__tests__/` directory with unit tests for all layers.

### Test Structure

```
domain/auth/__tests__/
├── authAdapter.test.ts      # Adapter transformation tests
├── authService.test.ts      # Service API call tests
└── useLogin.test.ts         # Use case React Query hook tests
```

### Testing Adapters

Test data transformations between API and domain entities:

```typescript
describe('authAdapter', () => {
  describe('toUser', () => {
    it('should convert API user to domain User entity', () => {
      const apiUser: ApiUser = {
        user_id: '123',
        email_address: 'test@example.com',
        // ...
      };

      const result = authAdapter.toUser(apiUser);

      expect(result).toEqual({
        id: '123',
        email: 'test@example.com',
        // ...
      });
    });
  });
});
```

### Testing Services

Mock `fetch` and test API communication:

```typescript
global.fetch = jest.fn();

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully login user', async () => {
    const mockResponse = { /* ... */ };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await authService.login(credentials);

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/auth/login'),
      expect.objectContaining({ method: 'POST' })
    );
    expect(result).toEqual(mockResponse);
  });
});
```

### Testing Use Cases (React Query Hooks)

Use `@testing-library/react-native` to test hooks:

```typescript
import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return ({ children }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('useLogin', () => {
  it('should successfully login user', async () => {
    (authService.login as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ email: 'test@example.com', password: 'pass' });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(expectedData);
  });
});
```

### Running Tests

```bash
# Run all domain tests
npm test src/domain

# Run tests for specific domain
npm test src/domain/auth

# Run tests in watch mode
npm test -- --watch
```

### Test Best Practices

✅ **DO:**
- Test all adapter transformations
- Mock external dependencies (API calls, storage)
- Test error cases and edge conditions
- Use `waitFor` for async operations in hooks
- Keep tests isolated and independent

❌ **DON'T:**
- Make real API calls in tests
- Test implementation details
- Share state between tests
- Skip error case testing
