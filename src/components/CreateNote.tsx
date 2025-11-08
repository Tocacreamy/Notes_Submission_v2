import { type NewNote, NewNoteSchema } from "../lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import useCreateNote from "../hooks/useCreateNote";

const CreateNotes = () => {
  const { isLoading, isSuccess, error, addNewNote } = useCreateNote();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewNote>({
    resolver: zodResolver(NewNoteSchema),
  });

  const onSubmit: SubmitHandler<NewNote> = (data) => {
    addNewNote({ title: data.title, body: data.body });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="title">
        <input type="text" id="title" {...register("title")} />
      </label>
      <p>{errors.title?.message}</p>

      <label htmlFor="body">
        <textarea {...register("body")} />
      </label>
      <p>{errors.body?.message}</p>

      <button type="submit">Tambah Catatan</button>
      {isLoading && <p>Loading...</p>}
      {isSuccess && <p>Berhasil Menambah catatan</p>}
      {error && <p>{error}</p>}
    </form>
  );
};

export default CreateNotes;
