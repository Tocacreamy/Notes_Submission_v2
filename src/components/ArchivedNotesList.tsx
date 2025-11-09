import useArchivedNotes from "../hooks/useArchivedNotes";
import Loading from "./ui/Loading";
import NoteCard from "./ui/NoteCard";

const ArchiveNotesList = () => {
  const { data: notes, isLoading, error } = useArchivedNotes();

  if (isLoading) {
    return <Loading/>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (!notes || notes.length === 0) {
    return <div>Tidak ada catatan yang diarsipkan.</div>;
  }

  return (
    <div>
      <h1>Catatan yang diarsipkan</h1>
      <ul>
        {notes.map((note) => (
          <NoteCard {...note} key={note.id} />
        ))}
      </ul>
    </div>
  );
}

export default ArchiveNotesList