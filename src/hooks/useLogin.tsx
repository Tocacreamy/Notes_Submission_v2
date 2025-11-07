import React from "react";
import type { LoginCredentials } from "../lib/apiTypes";
import { login } from "../services/api";

const useLogin = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const loginUser = async ({ email, password }: LoginCredentials) => {
    try {
      setIsLoading(true);
      const result = await login({ email, password });
      if (result.error) {
        setError("Registration failed");
        setIsLoading(false);
      } else {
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
