import { Route, Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import ActiveNotesList from "./components/ActiveNotesList";
import ArchiveNotesList from "./components/ArchivedNotesList";
import CreateNotes from "./components/CreateNote";
import NoteDetail from "./components/NoteDetail";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />}>
        <Route index element={<ActiveNotesList />} />
        <Route path="/notes/archived" element={<ArchiveNotesList />} />
        <Route path="/notes/addnote" element={<CreateNotes />} />
        <Route path="/notes/:id" element={<NoteDetail />} />
      </Route>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
  );
};

export default App;
