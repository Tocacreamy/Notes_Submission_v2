import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useRegister from "../hooks/useRegister";

const UserSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.email("FOrmat email tidak valid"),
  password: z.string().min(8, "password minimal 8"),
});

type UserType = z.infer<typeof UserSchema>;

const Register = () => {
  const { registerUser, isLoading, isSuccess, error } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserType>({
    resolver: zodResolver(UserSchema),
  });

  const onSubmit: SubmitHandler<UserType> = (data) => {
    registerUser({ name: data.name, email: data.email, password: data.password });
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
      {isSuccess && <p>Registration successful!</p> }
      {error && <p>{error}</p>}
    </div>
  );
};

export default Register;
