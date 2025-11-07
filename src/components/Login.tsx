import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useLogin from "../hooks/useLogin";
import { LoginSchema, type LoginCredentials } from "../lib/types";

const Login = () => {
  const { isLoading, isSuccess, error, loginUser } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit: SubmitHandler<LoginCredentials> = (data) => {
    loginUser({ email: data.email, password: data.password });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" {...register("email")} />
      <p>{errors.email?.message}</p>

      <label htmlFor="password">Password</label>
      <input type="password" id="password" {...register("password")} />
      <p>{errors.password?.message}</p>

      <button type="submit">Login</button>
      {isLoading && <p>Loading..</p>}
      {isSuccess && <p>Berhasil login</p>}
      {error && <p>{error}</p>}
    </form>
  );
};

export default Login;
