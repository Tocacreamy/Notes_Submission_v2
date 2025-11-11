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
import { useLanguage } from "../contexts/LanguageContext";

const NoteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: note, isLoading, error } = useNoteDetail(id!);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleArchive = async () => {
    if (note?.archived) {
      await unarchiveNote(id!);
    } else {
      await archiveNote(id!);
    }
    navigate("/");
  };

  const handleDelete = async () => {
    if (window.confirm(t("notes.deleteConfirm"))) {
      await deleteNote(id!);
      navigate("/");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="container mx-auto text-center pt-10">
        <p className="text-destruct text-lg">
          {t("common.error")}: {error}
        </p>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="container mx-auto text-center pt-10">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          {t("notes.noteNotFound")}
        </p>
      </div>
    );
  }

  return (
    <section className="container mx-auto pt-4 max-w-3xl px-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <Link
            className="h-10 w-10 rounded-full flex cursor-pointer text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            to="/"
            title={t("actions.back")}
          >
            <BiLeftArrowAlt className="w-6 h-6 m-auto" />
          </Link>

          <div className="flex gap-2">
            <button
              onClick={handleArchive}
              className="h-10 w-10 rounded-full cursor-pointer text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-900 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              title={
                note.archived ? t("actions.unarchive") : t("actions.archive")
              }
            >
              {note.archived ? (
                <BiArchiveOut className="w-6 h-6 m-auto" />
              ) : (
                <BiArchiveIn className="w-6 h-6 m-auto" />
              )}
            </button>

            <button
              onClick={handleDelete}
              className="h-10 w-10 rounded-full cursor-pointer text-gray-400 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title={t("actions.delete")}
            >
              <BiTrash className="w-6 h-6 m-auto" />
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-2 text-foreground dark:text-foreground-d">
            {note.title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {formatDate(new Date(note.createdAt))}
          </p>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-foreground dark:text-foreground-d whitespace-pre-wrap">
              {note.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoteDetail;
