import { type NewNote, createNewNoteSchema } from "../lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import useCreateNote from "../hooks/useCreateNote";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const CreateNotes = () => {
  const { isLoading, isSuccess, error, addNewNote } = useCreateNote();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewNote>({
    resolver: zodResolver(createNewNoteSchema(t)),
  });

  const onSubmit: SubmitHandler<NewNote> = (data) => {
    addNewNote({ title: data.title, body: data.body });
  };

  useEffect(() => {
    if (isSuccess) {
      reset();
      setTimeout(() => {
        navigate("/");
      }, 1500);
    }
  }, [isSuccess, navigate, reset]);

  return (
    <section className="container mx-auto max-w-2xl pt-4 px-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-3xl font-bold mb-6 text-foreground dark:text-foreground-d">
          {t("notes.createNote")}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium mb-2 text-foreground dark:text-foreground-d"
            >
              {t("notes.title")}
            </label>
            <input
              type="text"
              id="title"
              {...register("title")}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-foreground dark:text-foreground-d"
              placeholder={t("notes.enterTitle")}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-destruct">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="body"
              className="block text-sm font-medium mb-2 text-foreground dark:text-foreground-d"
            >
              {t("notes.content")}
            </label>
            <textarea
              id="body"
              {...register("body")}
              rows={8}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-foreground dark:text-foreground-d resize-none"
              placeholder={t("notes.enterContent")}
            />
            {errors.body && (
              <p className="mt-1 text-sm text-destruct">
                {errors.body.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? t("notes.creating") : t("notes.createButton")}
          </button>

          {isSuccess && (
            <p className="text-center text-green-600 dark:text-green-400 text-sm">
              {t("notes.createSuccess")}
            </p>
          )}
          {error && (
            <p className="text-center text-destruct text-sm">{error}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default CreateNotes;
