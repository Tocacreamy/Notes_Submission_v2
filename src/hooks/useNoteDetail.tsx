import { useEffect, useState } from "react";
import { getNote } from "../services/api";
import { type NoteData } from "../lib/types";

const useNoteDetail = (id: string) => {
  const [data, setData] = useState<NoteData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      setData(null);
      setError(null);
      return;
    }

    let isMounted = true;

    const fetchDetailNote = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getNote(id);

        if (!isMounted) {
          return;
        }

        if (result.error) {
          setError(result.message || "Gagal mengambil detail catatan");
          setData(null);
        } else {
          setData(result.data);
        }
      } catch {
        if (isMounted) {
          setError("Terjadi kesalahan jaringan.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDetailNote();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { data, isLoading, error };
};

export default useNoteDetail;
