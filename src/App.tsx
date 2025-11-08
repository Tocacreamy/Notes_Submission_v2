import { Route, Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import ActiveNotesList from "./components/ActiveNotesList";
import ArchiveNotesList from "./components/ArchivedNotesList";
import CreateNotes from "./components/CreateNote";
import NoteDetail from "./components/NoteDetail";

const App = () => {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/notes" element={<ActiveNotesList />} />
      <Route path="/notes/archived" element={<ArchiveNotesList />} />
      <Route path="/addnote" element={<CreateNotes />} />
      <Route path="notes/:id" element={<NoteDetail/>} />
    </Routes>
  );
};

export default App;
