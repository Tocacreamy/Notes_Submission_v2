import { z } from 'zod';

// ZOD Schema

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
});

export const RegisterSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.email("FOrmat email tidak valid"),
  password: z.string().min(8, "password minimal 8"),
});

export const NewNoteSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi"),
  body: z.string().min(1, "Isi catatan wajib diisi"),
});

// Type Definitions

export type LoginCredentials = z.infer<typeof LoginSchema>;


export type RegisterCredentials = z.infer<typeof RegisterSchema>;

export type NewNote = z.infer<typeof NewNoteSchema>;

export type UserData = {
  id: string;
  name: string;
  email: string;
};

export type NoteData = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  archived: boolean;
};

export type LoginSuccessData = {
  accessToken: string;
};

export type ApiResponse<T> = {
  status: 'success' | 'fail';
  message: string;
  data: T;
};

export type AppResponse<T> = {
  error: boolean;
  data: T | null;
  message?: string | null;
};