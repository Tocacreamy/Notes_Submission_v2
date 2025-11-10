import { z } from "zod";

// ZOD Schema - We'll create these dynamically based on language
export const createLoginSchema = (t: (key: string) => string) =>
  z.object({
    email: z
      .string()
      .min(1, t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    password: z.string().min(8, t("validation.passwordMin")),
  });

export const createRegisterSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(1, t("validation.nameRequired")),
    email: z
      .string()
      .min(1, t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    password: z.string().min(8, t("validation.passwordMin")),
  });

export const createNewNoteSchema = (t: (key: string) => string) =>
  z.object({
    title: z.string().min(1, t("validation.titleRequired")),
    body: z.string().min(1, t("validation.bodyRequired")),
  });

// Type Definitions
export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = {
  name: string;
  email: string;
  password: string;
};

export type NewNote = {
  title: string;
  body: string;
};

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
  status: "success" | "fail";
  message: string;
  data: T;
};

export type AppResponse<T> = {
  error: boolean;
  data: T | null;
  message?: string | null;
};
