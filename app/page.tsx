"use client";

import { useEffect, useState } from "react";
import { DataStore } from "@aws-amplify/datastore";
import { Note } from "../src/models";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function loadNotes() {
    const data = await DataStore.query(Note);
    setNotes(data);
  }

  useEffect(() => {
    loadNotes();
    const sub = DataStore.observe(Note).subscribe(loadNotes);
    return () => sub.unsubscribe();
  }, []);

  async function addNote() {
    if (!title || !content) return;

    await DataStore.save(
      new Note({
        title,
        content,
      })
    );

    setTitle("");
    setContent("");
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>Notes</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: 8 }}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ width: "100%", padding: 8, marginTop: 8 }}
      />

      <button onClick={addNote} style={{ marginTop: 10 }}>
        Add Note
      </button>

      <hr />

      {notes.map((note) => (
        <div key={note.id} style={{ marginBottom: 12 }}>
          <strong>{note.title}</strong>
          <div>{note.content}</div>
        </div>
      ))}
    </main>
  );
}
