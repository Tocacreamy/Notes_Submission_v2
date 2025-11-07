import useActiveNotes from "../hooks/useActiveNotes";

const ActiveNotesList = () => {
  const { data: notes, isLoading, error } = useActiveNotes();

  if (isLoading) {
    return <div>Memuat Catatan...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (!notes || notes.length === 0) {
    return <div>Tidak ada catatan aktif.</div>;
  }

  return (
    <div>
      <h1>Catatan Aktif Saya</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActiveNotesList;
