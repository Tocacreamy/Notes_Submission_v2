import useActiveNotes from "../hooks/useActiveNotes";
import Loading from "./ui/Loading";
import NoteCard from "./ui/NoteCard";
import SearchBar from "./ui/SearchBar";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const ActiveNotesList = () => {
  const { data: notes, isLoading, error } = useActiveNotes();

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
    return <div>Error: {error}</div>;
  }
  if (!notes || notes.length === 0) {
    return <div>Tidak ada catatan aktif.</div>;
  }

  return (
    <section className="container text-destruct m-auto">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      <h1 className="text-2xl font-bold ">Catatan Aktif Saya</h1>
      <div className="grid grid-cols-1 gap-4 grid-flow-row md:grid-cols-2 lg:grid-cols-3">
        {notes.length === 0 && (
          <p className="text-gray-500 col-span-full">
            Tidak ada catatan aktif.
          </p>
        )}
        {notes.length > 0 && filteredNotes.length === 0 && (
          <p className="text-gray-500 col-span-full">
            Tidak ada catatan yang cocok dengan "{searchQuery}".
          </p>
        )}

        {filteredNotes.map((note) => (
          <NoteCard key={note.id} {...note} />
        ))}
      </div>
    </section>
  );
};

export default ActiveNotesList;
