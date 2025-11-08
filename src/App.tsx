import { Route, Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import ActiveNotesList from "./components/ActiveNotesList";
import ArchiveNotesList from "./components/ArchivedNotesList"; 

const App = () => {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/notes" element={<ActiveNotesList />} />
      <Route path="/notes/archived" element={<ArchiveNotesList/>} />
    </Routes>
  );
};

export default App;
