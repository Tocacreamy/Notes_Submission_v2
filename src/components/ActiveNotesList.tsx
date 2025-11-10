import useActiveNotes from "../hooks/useActiveNotes";
import Loading from "./ui/Loading";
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
    <section className="container text-destruct m-auto">
      <h1 className="text-2xl font-bold ">Catatan Aktif Saya</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2">
        {notes.map((note) => (
          <NoteCard {...note} key={note.id}/>
        ))}
      </div>
    </section>
  );
};

export default ActiveNotesList;
