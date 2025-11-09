import useActiveNotes from "../hooks/useActiveNotes";
import Loading from "./ui/Loading";
import Navigation from "./ui/Navigation";
import NoteCard from "./ui/NoteCard";
const ActiveNotesList = () => {
  const { data: notes, isLoading, error } = useActiveNotes();

  if (isLoading) {
    return <Loading />;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (!notes || notes.length === 0) {
    return <div>Tidak ada catatan aktif.</div>;
  }

  return (
    <div>
      <Navigation/>
      <h1 className="text-3xl">Catatan Aktif Saya</h1>
      <ul>
        {notes.map((note) => (
          <NoteCard {...note} key={note.id}/>
        ))}
      </ul>
    </div>
  );
};

export default ActiveNotesList;
