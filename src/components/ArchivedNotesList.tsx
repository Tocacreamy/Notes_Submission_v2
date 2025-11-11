import useArchivedNotes from "../hooks/useArchivedNotes";
import Loading from "./ui/Loading";
import NoteCard from "./ui/NoteCard";
import { LuArchive } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";

const ArchiveNotesList = () => {
  const { data: notes, isLoading, error } = useArchivedNotes();
  const { t } = useLanguage();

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

  return (
    <section className="container mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <LuArchive className="w-8 h-8 text-orange-500" />
        <h1 className="text-3xl font-bold text-foreground dark:text-foreground-d">
          {t("notes.archivedNotes")}
        </h1>
      </div>

      {!notes || notes.length === 0 ? (
        <div className="text-center py-16">
          <LuArchive className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {t("notes.noArchivedNotes")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <NoteCard {...note} key={note.id} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ArchiveNotesList;
