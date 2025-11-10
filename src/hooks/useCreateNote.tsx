import { useState } from "react";
import type { NewNote } from "../lib/types";
import { addNote } from "../services/api";

const useCreateNote = () => {
  const [isLoading, setIsLoading] = useState(false); 
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addNewNote = async ({ title, body }: NewNote) => {
    setIsLoading(true); 
    setError(null); 
    setIsSuccess(false); 

    try {
      const result = await addNote({ title, body });

      if (result.error) {
        setError("catatan gagal dibuat");
      } else {
        setIsSuccess(true);
      }
    } catch {
      setError("Terjadi kesalahan saat membuat catatan");
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, isSuccess, error, addNewNote };
};

export default useCreateNote;
