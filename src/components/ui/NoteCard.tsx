import type { NoteData } from "../../lib/types";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";

const NoteCard = (note: NoteData) => {
  return (
    <Link to={`${note.id}`}>
      <div className="pt-3 hover:text-slate-600">
        <h2 className="text-2xl">{note.title}</h2>
        <p>{formatDate(new Date(note.createdAt))}</p>
        <p>{note.body}</p>
      </div>
    </Link>
  );
};

export default NoteCard;
