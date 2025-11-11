import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createRegisterSchema, type RegisterCredentials } from "../lib/types";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { register as registerApi } from "../services/api";
import { useState } from "react";

const Register = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterCredentials>({
    resolver: zodResolver(createRegisterSchema(t)),
  });

  const onSubmit: SubmitHandler<RegisterCredentials> = async (data) => {
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);

    try {
      const result = await registerApi({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (result.error) {
        setError(t("auth.registerFailed"));
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch {
      setError(t("auth.unexpectedError"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-foreground dark:text-foreground-d">
            {t("auth.register")}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2 text-foreground dark:text-foreground-d"
              >
                {t("auth.name")}
              </label>
              <input
                {...register("name")}
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-foreground dark:text-foreground-d"
                placeholder={t("auth.name")}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-destruct">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2 text-foreground dark:text-foreground-d"
              >
                {t("auth.email")}
              </label>
              <input
                {...register("email")}
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-foreground dark:text-foreground-d"
                placeholder={t("auth.email")}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-destruct">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2 text-foreground dark:text-foreground-d"
              >
                {t("auth.password")}
              </label>
              <input
                {...register("password")}
                type="password"
                id="password"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-foreground dark:text-foreground-d"
                placeholder={t("auth.password")}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-destruct">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? t("auth.loading") : t("auth.registerButton")}
            </button>

            {isSuccess && (
              <p className="text-center text-green-600 dark:text-green-400 text-sm">
                {t("auth.registerSuccess")}
              </p>
            )}
            {error && (
              <p className="text-center text-destruct text-sm">{error}</p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            {t("auth.alreadyHaveAccount")}{" "}
            <Link
              to="/login"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              {t("auth.loginHere")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
