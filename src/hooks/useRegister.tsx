import {useState} from "react";
import { register } from "../services/api";
import type { RegisterCredentials } from "../lib/types";

const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const registerUser = async ({
    name,
    email,
    password,
  }: RegisterCredentials) => {
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);

    try {
      const result = await register({ name, email, password });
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

  return { isLoading, isSuccess, error, registerUser };
};

export default useRegister;
