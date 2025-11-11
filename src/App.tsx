import { Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import ProtectedRoute from "./components/guards/ProtectedRoute";
import PublicRoute from "./components/guards/PublicRoute";
import Register from "./components/Register";
import Login from "./components/Login";
import ActiveNotesList from "./components/ActiveNotesList";
import ArchiveNotesList from "./components/ArchivedNotesList";
import CreateNotes from "./components/CreateNote";
import NoteDetail from "./components/NoteDetail";
import HomePage from "./pages/HomePage";
import AuthLayout from "./pages/AuthLayout";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Routes>
            {/* Public Routes (Auth) */}
            <Route element={<PublicRoute />}>
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<HomePage />}>
                <Route index element={<ActiveNotesList />} />
                <Route path="/archived" element={<ArchiveNotesList />} />
                <Route path="/addnote" element={<CreateNotes />} />
                <Route path="/notes/:id" element={<NoteDetail />} />
              </Route>
            </Route>

            {/* Redirects */}
            <Route
              path="/notes/archived"
              element={<Navigate to="/archived" replace />}
            />
            <Route
              path="/notes/addnote"
              element={<Navigate to="/addnote" replace />}
            />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
