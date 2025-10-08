import React from "react";
import useInput from "../hooks/useInput";
import { addNote } from "../utils/network-data";
import { useNavigate } from "react-router-dom";

export default function AddNote() {
  const title = useInput("");
  const body = useInput("");
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await addNote({ title: title.value, body: body.value });
      nav("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Tambah Catatan</h2>
      <form onSubmit={onSubmit}>
        <label>Judul</label>
        <input value={title.value} onChange={title.onChange} required />
        <label>Isi</label>
        <textarea value={body.value} onChange={body.onChange} required />
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
