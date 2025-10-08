import React from "react";
import { Link } from "react-router-dom";

export default function NoteItem({ note, onDelete }) {
  return (
    <li>
      <Link to={`/notes/${note.id}`}>
        <h3>{note.title}</h3>
      </Link>
      <p>{note.body?.slice(0, 120)}</p>
      <button onClick={onDelete}>Hapus</button>
    </li>
  );
}
