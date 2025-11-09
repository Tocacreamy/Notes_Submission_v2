import { useParams } from "react-router-dom";
import useNoteDetail from "../hooks/useNoteDetail";
import Loading from "./ui/Loading";
import { formatDate } from "../utils/formatDate";

const NoteDetail = () => {
  const { id } = useParams<{ id: string }>();

  const { data: note, isLoading, error } = useNoteDetail(id!);

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <div style={{ color: "red" }}>Error: {error}</div>;
  }

  if (!note) {
    return <div>Catatan tidak ditemukan.</div>;
  }

  return (
    <div>
      <div>
        <button>Kembali</button>
        <button>{note.archived ? "Unarchive" : "Arsipkan"}</button>
        <button>Hapus</button>
      </div>
      <div>
        <h1 className="text-3xl">{note.title}</h1>
        <p>{formatDate(new Date(note.createdAt))}</p>
        <hr />
        <p>{note.body}</p>
      </div>
    </div>
  );
};

export default NoteDetail;
