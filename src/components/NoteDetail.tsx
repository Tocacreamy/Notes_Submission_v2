import { useParams } from "react-router-dom";
import useNoteDetail from "../hooks/useNoteDetail";

const NoteDetail = () => {
  const { id } = useParams<{ id: string }>();

  const { data: note, isLoading, error } = useNoteDetail(id!);

  if (isLoading) {
    return <div>Memuat catatan...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>Error: {error}</div>;
  }

  if (!note) {
    return <div>Catatan tidak ditemukan.</div>;
  }

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.createdAt}</p>
      <hr />
      <p>{note.body}</p>
    </div>
  );
};

export default NoteDetail;
