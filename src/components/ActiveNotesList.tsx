import useActiveNotes from "../hooks/useActiveNotes";
import Loading from "./ui/Loading";
import NoteCard from "./ui/NoteCard";
import SearchBar from "./ui/SearchBar";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LuStickyNote } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";

const ActiveNotesList = () => {
  const { data: notes, isLoading, error } = useActiveNotes();
  const { t } = useLanguage();

  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const handleSearchChange = (query: string) => {
    if (query) {
      setSearchParams({ search: query });
    } else {
      searchParams.delete("search");
      setSearchParams(searchParams);
    }
  };

  const filteredNotes = useMemo(() => {
    if (!notes) return [];

    return notes.filter((note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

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
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      <div className="flex items-center gap-3 mb-6">
        <LuStickyNote className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold text-foreground dark:text-foreground-d">
          {t("notes.activeNotes")}
        </h1>
      </div>

      {!notes || notes.length === 0 ? (
        <div className="text-center py-16">
          <LuStickyNote className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {t("notes.noActiveNotes")}
          </p>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="text-center py-16">
          <LuStickyNote className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {t("notes.noSearchResults", { query: searchQuery })}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} {...note} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ActiveNotesList;
