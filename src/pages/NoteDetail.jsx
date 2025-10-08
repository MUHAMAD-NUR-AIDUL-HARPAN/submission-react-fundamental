import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getNote, deleteNote } from "../utils/network-data";

export default function NoteDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await getNote(id);
        setNote(res.data || res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const onDelete = async () => {
    if (!confirm("Hapus catatan?")) return;
    try {
      await deleteNote(id);
      nav("/");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!note) return <p>Catatan tidak ditemukan</p>;

  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.body}</p>
      <button onClick={onDelete}>Hapus</button>
      <Link to="/">Kembali</Link>
    </div>
  );
}
