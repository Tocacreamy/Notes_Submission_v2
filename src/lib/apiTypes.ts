export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = LoginCredentials & {
  name: string;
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
  status: 'success' | 'fail';
  message: string;
  data: T;
};

export type AppResponse<T> = {
  error: boolean;
  data: T | null;
};