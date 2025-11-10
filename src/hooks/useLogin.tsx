import { useState } from "react";
import type { LoginCredentials } from "../lib/types";
import { login, putAccessToken } from "../services/api";

const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false); 
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginUser = async ({ email, password }: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);

    try {
      const result = await login({ email, password });
      if (result.error) {
        setError("Login failed");
      }

      if (!result.error && result.data) {
        putAccessToken(result.data.accessToken);
        setIsSuccess(true);
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, isSuccess, error, loginUser };
};
export default useLogin;
