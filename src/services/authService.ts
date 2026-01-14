const API_BASE_URL = process.env.API_BASE_URL || 'https://api.whuups.com';

type TokenProvider = () => Promise<string | null>;

let tokenProvider: TokenProvider | null = null;

export const setTokenProvider = (provider: TokenProvider): void => {
    tokenProvider = provider;
};

export const getAuthToken = async (): Promise<string | null> => {
    if (!tokenProvider) return null;
    return tokenProvider();
};

interface RequestConfig extends RequestInit {
    requireAuth?: boolean;
}

interface ApiError extends Error {
    status: number;
    body: string;
}

const createApiError = (status: number, body: string): ApiError => {
    const error = new Error(`API Error: ${status}`) as ApiError;
    error.status = status;
    error.body = body;
    return error;
};

export const request = async <T>(
    endpoint: string,
    config: RequestConfig = {}
): Promise<T> => {
    const { requireAuth = true, headers = {}, ...options } = config;

    const requestHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(headers as Record<string, string>),
    };

    if (requireAuth && tokenProvider) {
        const token = await tokenProvider();
        if (token) {
            requestHeaders['Authorization'] = `Bearer ${token}`;
        }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: requestHeaders,
    });

    if (!response.ok) {
        const body = await response.text();
        throw createApiError(response.status, body);
    }

    const text = await response.text();
    return text ? JSON.parse(text) : ({} as T);
};

export const api = {
    get: <T>(endpoint: string, config?: RequestConfig) =>
        request<T>(endpoint, { ...config, method: 'GET' }),

    post: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
        request<T>(endpoint, {
            ...config,
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined,
        }),

    put: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
        request<T>(endpoint, {
            ...config,
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined,
        }),

    patch: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
        request<T>(endpoint, {
            ...config,
            method: 'PATCH',
            body: data ? JSON.stringify(data) : undefined,
        }),

    delete: <T>(endpoint: string, config?: RequestConfig) =>
        request<T>(endpoint, { ...config, method: 'DELETE' }),
};

export default api;
