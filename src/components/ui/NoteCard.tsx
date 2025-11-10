import type { NoteData } from "../../lib/types";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";

const NoteCard = (note: NoteData) => {
  return (
    <Link to={`/notes/${note.id}`}>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 hover:-translate-y-1 transition-all duration-200 min-h-48 shadow-sm hover:shadow-md">
        <h2 className="text-xl font-semibold mb-2 text-foreground dark:text-foreground-d line-clamp-2">
          {note.title}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          {formatDate(new Date(note.createdAt))}
        </p>
        <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
          {note.body}
        </p>
      </div>
    </Link>
  );
};

export default NoteCard;
