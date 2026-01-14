import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Types for auth state
interface User {
    id: string;
    email?: string;
    wallet?: {
        address: string;
        chainId?: number;
    };
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    accessToken: string | null;
    login: () => Promise<void>;
    logout: () => Promise<void>;
    getAccessToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [accessToken, setAccessToken] = useState<string | null>(null);

    const isAuthenticated = !!user;

    const login = useCallback(async () => {
        setIsLoading(true);
        try {
            // This will be replaced with actual Privy login
            console.log('Login initiated');
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        setIsLoading(true);
        try {
            setUser(null);
            setAccessToken(null);
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getAccessToken = useCallback(async (): Promise<string | null> => {
        // Will be replaced with Privy's getAccessToken
        return accessToken;
    }, [accessToken]);

    const value: AuthContextType = {
        user,
        isAuthenticated,
        isLoading,
        accessToken,
        login,
        logout,
        getAccessToken,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
