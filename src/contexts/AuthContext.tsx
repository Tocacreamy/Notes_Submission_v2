import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { getAccessToken, getUserLogged, putAccessToken } from "../services/api";
import type { UserData } from "../lib/types";

interface AuthContextType {
  user: UserData | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (accessToken: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getAccessToken();
      
      if (token) {
        try {
          const result = await getUserLogged();
          if (!result.error && result.data) {
            setUser(result.data);
          } else {
            // Token invalid, clear it
            localStorage.removeItem("accessToken");
          }
        } catch {
          localStorage.removeItem("accessToken");
        }
      }
      
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (accessToken: string) => {
    putAccessToken(accessToken);
    const result = await getUserLogged();
    
    if (!result.error && result.data) {
      setUser(result.data);
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

