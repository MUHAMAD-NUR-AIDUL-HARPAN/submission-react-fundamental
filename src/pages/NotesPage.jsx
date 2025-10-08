import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getActiveNotes,
  deleteNote,
  getAccessToken,
} from "../utils/network-data";
import NoteItem from "../components/NoteItem";

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await getActiveNotes();
        if (!res.error && Array.isArray(res.data)) {
          setNotes(res.data);
        } else {
          setNotes([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  console.log("Token:", getAccessToken());

  const onDelete = async (id) => {
    if (!confirm("Hapus catatan ini?")) return;
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Daftar Catatan</h2>
      <Link to="/add">Tambah Catatan</Link>
      {loading ? (
        <p>Loading...</p>
      ) : notes.length === 0 ? (
        <p>Belum ada catatan</p>
      ) : (
        <ul>
          {notes.map((n) => (
            <NoteItem key={n.id} note={n} onDelete={() => onDelete(n.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotesPage;
