import { useEffect, useState } from "react";
import { getArchivedNotes } from "../services/api";
import { type NoteData } from "../lib/types";

const useArchivedNotes = () => {
  const [data, setData] = useState<NoteData[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getArchivedNotes();
        if (result.error) {
          setError(result.message || "Gagal mengambil catatan");
          setData(null);
        } else {
          setData(result.data);
        }
      } catch {
        setError("Terjadi kesalahan saat mengambil data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return { data, isLoading, error  };
};

export default useArchivedNotes;
