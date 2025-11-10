export type Language = "id" | "en";

export const translations = {
  id: {
    // Navigation
    nav: {
      appName: "Aplikasi Catatan",
      notes: "Catatan",
      addNote: "Tambah Catatan",
      archive: "Arsip",
    },
    // Auth
    auth: {
      login: "Masuk",
      register: "Daftar",
      logout: "Keluar",
      email: "Email",
      password: "Kata Sandi",
      name: "Nama",
      loginButton: "Masuk",
      registerButton: "Daftar",
      loading: "Memuat...",
      loginSuccess: "Berhasil login! Mengarahkan...",
      registerSuccess: "Pendaftaran berhasil! Mengarahkan ke halaman login...",
      loginFailed: "Login gagal. Periksa email dan password Anda.",
      registerFailed: "Pendaftaran gagal. Email mungkin sudah terdaftar.",
      unexpectedError: "Terjadi kesalahan yang tidak terduga",
      dontHaveAccount: "Belum punya akun?",
      alreadyHaveAccount: "Sudah punya akun?",
      registerHere: "Daftar di sini",
      loginHere: "Masuk di sini",
    },
    // Validation
    validation: {
      emailRequired: "Email wajib diisi",
      emailInvalid: "Format email tidak valid",
      passwordMin: "Password minimal 8 karakter",
      nameRequired: "Nama wajib diisi",
      titleRequired: "Judul wajib diisi",
      bodyRequired: "Isi catatan wajib diisi",
    },
    // Notes
    notes: {
      activeNotes: "Catatan Aktif",
      archivedNotes: "Catatan Diarsipkan",
      createNote: "Buat Catatan Baru",
      title: "Judul",
      content: "Konten",
      createButton: "Buat Catatan",
      creating: "Membuat...",
      searchPlaceholder: "Cari catatan...",
      noActiveNotes: "Tidak ada catatan aktif.",
      noArchivedNotes: "Tidak ada catatan yang diarsipkan.",
      noSearchResults: 'Tidak ada catatan yang cocok dengan "{{query}}".',
      createSuccess: "Berhasil menambah catatan! Mengarahkan...",
      createFailed: "Catatan gagal dibuat",
      noteNotFound: "Catatan tidak ditemukan.",
      deleteConfirm: "Apakah Anda yakin ingin menghapus catatan ini?",
      enterTitle: "Masukkan judul catatan",
      enterContent: "Masukkan isi catatan",
    },
    // Actions
    actions: {
      archive: "Arsipkan",
      unarchive: "Batalkan Arsip",
      delete: "Hapus",
      back: "Kembali",
    },
    // Common
    common: {
      error: "Kesalahan",
      loading: "Harap tunggu...",
      pageNotFound: "Halaman Tidak Ditemukan",
      pageNotFoundDesc: "Halaman yang Anda cari tidak ada.",
      backToHome: "Kembali ke Beranda",
    },
  },
  en: {
    // Navigation
    nav: {
      appName: "Notes App",
      notes: "Notes",
      addNote: "Add Note",
      archive: "Archive",
    },
    // Auth
    auth: {
      login: "Login",
      register: "Register",
      logout: "Logout",
      email: "Email",
      password: "Password",
      name: "Name",
      loginButton: "Login",
      registerButton: "Register",
      loading: "Loading...",
      loginSuccess: "Login successful! Redirecting...",
      registerSuccess: "Registration successful! Redirecting to login...",
      loginFailed: "Login failed. Check your email and password.",
      registerFailed: "Registration failed. Email may already be registered.",
      unexpectedError: "An unexpected error occurred",
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: "Already have an account?",
      registerHere: "Register here",
      loginHere: "Login here",
    },
    // Validation
    validation: {
      emailRequired: "Email is required",
      emailInvalid: "Invalid email format",
      passwordMin: "Password must be at least 8 characters",
      nameRequired: "Name is required",
      titleRequired: "Title is required",
      bodyRequired: "Note content is required",
    },
    // Notes
    notes: {
      activeNotes: "Active Notes",
      archivedNotes: "Archived Notes",
      createNote: "Create New Note",
      title: "Title",
      content: "Content",
      createButton: "Create Note",
      creating: "Creating...",
      searchPlaceholder: "Search notes...",
      noActiveNotes: "No active notes.",
      noArchivedNotes: "No archived notes.",
      noSearchResults: 'No notes match "{{query}}".',
      createSuccess: "Note created successfully! Redirecting...",
      createFailed: "Failed to create note",
      noteNotFound: "Note not found.",
      deleteConfirm: "Are you sure you want to delete this note?",
      enterTitle: "Enter note title",
      enterContent: "Enter note content",
    },
    // Actions
    actions: {
      archive: "Archive",
      unarchive: "Unarchive",
      delete: "Delete",
      back: "Back",
    },
    // Common
    common: {
      error: "Error",
      loading: "Please wait...",
      pageNotFound: "Page Not Found",
      pageNotFoundDesc: "The page you're looking for doesn't exist.",
      backToHome: "Back to Home",
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.id;
