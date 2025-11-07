import type {
  ApiResponse,
  AppResponse,
  LoginCredentials,
  LoginSuccessData,
  RegisterCredentials,
  UserData,
  NewNote,
  NoteData,
} from "../lib/types.ts";

const BASE_URL = "https://notes-api.dicoding.dev/v1";

function getAccessToken(): string | null {
  const token = localStorage.getItem("accessToken");
  console.log("Mencoba mengambil token:", token);
  return token;
}

function putAccessToken(accessToken: string): void {
  localStorage.setItem("accessToken", accessToken);
}

async function fetchWithToken(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });
}

async function login({
  email,
  password,
}: LoginCredentials): Promise<AppResponse<LoginSuccessData>> {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const responseJson = (await response.json()) as ApiResponse<LoginSuccessData>;

  if (responseJson.status !== "success") {
    alert(responseJson.message);
    return { error: true, data: null };
  }
  return { error: false, data: responseJson.data };
}

async function register({
  name,
  email,
  password,
}: RegisterCredentials): Promise<{ error: boolean }> {
  const response = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const responseJson = (await response.json()) as ApiResponse<null>;

  if (responseJson.status !== "success") {
    alert(responseJson.message);
    return { error: true };
  }

  return { error: false };
}

async function getUserLogged(): Promise<AppResponse<UserData>> {
  const response = await fetchWithToken(`${BASE_URL}/users/me`);
  const responseJson = (await response.json()) as ApiResponse<UserData>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function addNote({
  title,
  body,
}: NewNote): Promise<AppResponse<NoteData>> {
  const response = await fetchWithToken(`${BASE_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, body }),
  });

  const responseJson = (await response.json()) as ApiResponse<NoteData>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function getActiveNotes(): Promise<AppResponse<NoteData[]>> {
  const response = await fetchWithToken(`${BASE_URL}/notes`);
  const responseJson = (await response.json()) as ApiResponse<NoteData[]>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function getArchivedNotes(): Promise<AppResponse<NoteData[]>> {
  const response = await fetchWithToken(`${BASE_URL}/notes/archived`);
  const responseJson = (await response.json()) as ApiResponse<NoteData[]>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function getNote(id: string): Promise<AppResponse<NoteData>> {
  const response = await fetchWithToken(`${BASE_URL}/notes/${id}`);
  const responseJson = (await response.json()) as ApiResponse<NoteData>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function archiveNote(id: string): Promise<AppResponse<NoteData>> {
  const response = await fetchWithToken(`${BASE_URL}/notes/${id}/archive`, {
    method: "POST",
  });

  const responseJson = (await response.json()) as ApiResponse<null>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function unarchiveNote(id: string) {
  const response = await fetchWithToken(`${BASE_URL}/notes/${id}/unarchive`, {
    method: "POST",
  });

  const responseJson = (await response.json()) as ApiResponse<null>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function deleteNote(id: string): Promise<AppResponse<NoteData>> {
  const response = await fetchWithToken(`${BASE_URL}/notes/${id}`, {
    method: "DELETE",
  });

  const responseJson = (await response.json()) as ApiResponse<null>;

  if (responseJson.status !== "success") {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

export {
  getAccessToken,
  putAccessToken,
  login,
  register,
  getUserLogged,
  addNote,
  getActiveNotes,
  getArchivedNotes,
  getNote,
  archiveNote,
  unarchiveNote,
  deleteNote,
};
