import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useLogin from "../hooks/useLogin";

const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
});

type LoginType = z.infer<typeof LoginSchema>;

const Login = () => {
  const { isLoading, isSuccess, error, loginUser } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit: SubmitHandler<LoginType> = (data) => {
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
