import type { NoteData } from "../../lib/types";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";

const NoteCard = (note: NoteData) => {
  return (
    <Link to={`notes/${note.id}`}>
      <div className="pt-3 bg-background dark:bg-background-d p-2 my-2 text-foreground dark:text-foreground-d hover:-translate-y-1 transition duration-200 border-2 rounded-md min-h-48">
        <h2 className="text-2xl font-semibold">{note.title}</h2>
        <p className="">{formatDate(new Date(note.createdAt))}</p>
        <p className="py-2">{note.body}</p>
      </div>
    </Link>
  );
};

export default NoteCard;
