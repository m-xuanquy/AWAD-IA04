import { useEffect, useState } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import type { User } from "@/types/common";
import { getRefreshToken, setAccessToken, setRefreshToken } from "@/lib/axios";
import { authApi } from "@/api/auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Restore session on mount
    const restoreSession = async () => {
      const refreshToken = getRefreshToken();

      if (!refreshToken) {
        setIsLoading(false);
        return;
      }

      try {
        // Fetch user profile to restore session
        const userData = await authApi.getProfile();
        setUser(userData);
        setIsAuthenticated(true);
        // console.log('Session restored:', userData);
      } catch (error) {
        console.error('Failed to restore session:', error);
        // If profile fetch fails, clear tokens
        setAccessToken(null);
        setRefreshToken(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    setIsAuthenticated(false);
  };

  const handleSetUser = (newUser: User | null) => {
    setUser(newUser);
    setIsAuthenticated(!!newUser);
  };

  return (
    <AuthContext.Provider value={{
      user,
      setUser: handleSetUser,
      isAuthenticated,
      isLoading,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

