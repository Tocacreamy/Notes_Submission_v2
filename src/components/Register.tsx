import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useRegister from "../hooks/useRegister";
import { RegisterSchema, type RegisterCredentials } from "../lib/types";

const Register = () => {
  const { registerUser, isLoading, isSuccess, error } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterCredentials>({
    resolver: zodResolver(RegisterSchema),
  });

  const onSubmit: SubmitHandler<RegisterCredentials> = (data) => {
    registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">name</label>
        <input {...register("name")} type="text" id="name" />
        <p>{errors.name?.message}</p>

        <label htmlFor="email">Email</label>
        <input {...register("email")} type="email" id="email" />
        <p>{errors.email?.message}</p>

        <label htmlFor="password">Password</label>
        <input {...register("password")} type="password" id="password" />
        <p>{errors.password?.message}</p>

        <button type="submit">Submit</button>
      </form>
      {isLoading && <p>Loading...</p>}
      {isSuccess && <p>Registration successful!</p>}
      {error && <p>{error}</p>}
    </div>
  );
};

export default Register;
