import { useParams, Link, useNavigate } from "react-router-dom";
import useNoteDetail from "../hooks/useNoteDetail";
import Loading from "./ui/Loading";
import { formatDate } from "../utils/formatDate";
import {
  BiArchiveIn,
  BiArchiveOut,
  BiTrash,
  BiLeftArrowAlt,
} from "react-icons/bi";
import { archiveNote, unarchiveNote, deleteNote } from "../services/api";

const NoteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: note, isLoading, error } = useNoteDetail(id!);
  const navigate = useNavigate();

  const handleArchive = () => {
    if (note?.archived) {
      unarchiveNote(id!);
    } else {
      archiveNote(id!);
    }
    navigate("/");
  };

  const handleDelete = () => {
    deleteNote(id!);
    navigate("/");
  };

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
    <section className="container flex flex-col gap-4 mx-auto pt-4 max-w-3xl">
      <div className="flex justify-between items-center   rounded-md ">
        <Link
          className="h-10 w-10  rounded-full flex cursor-pointer text-slate-400 hover:bg-blue-100 hover:text-blue-400"
          to="/"
        >
          <BiLeftArrowAlt className="w-6 h-6 m-auto" />
        </Link>
        <div className="flex h-auto ">
          <button
            onClick={handleArchive}
            className="h-10 w-10  rounded-full cursor-pointer text-slate-400 hover:bg-orange-100 hover:text-orange-400"
          >
            {note?.archived ? (
              <BiArchiveOut className="w-6 h-6 m-auto " />
            ) : (
              <BiArchiveIn className="w-6 h-6 m-auto" />
            )}
          </button>
          <button
            onClick={handleDelete}
            className="h-10 w-10  rounded-full cursor-pointer text-slate-400 hover:bg-red-100 hover:text-red-400"
          >
            <BiTrash className="w-6 h-6 m-auto" />
          </button>
        </div>
      </div>

      <div className="pt-2 px-2">
        <h2 className="text-3xl font-semibold">{note?.title}</h2>
        <p className="text-sm text-gray-500">
          {formatDate(new Date(note!.createdAt))}
        </p>
        <p className="mt-2">{note!.body}</p>
      </div>
    </section>
  );
};

export default NoteDetail;
