import { useEffect, useState } from "react";
import api, { ENDPOINTS } from "../utils/api";
import AddNotes from "./AddNotes";
import NoteCard from "../components/NoteCard";
import { toast } from "react-hot-toast";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      // If your actual list route differs, change ENDPOINTS.LIST_NOTES in api.js
      const res = await api.get(ENDPOINTS.LIST_NOTES);
      setNotes(Array.isArray(res.data) ? res.data : res.data?.notes || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAdded = (newNote) => {
    // Optimistic add; you can re-fetch if you prefer
    setNotes((prev) => [newNote?.note || newNote, ...prev]);
  };

  return (
    <div style={{padding:24, display:"grid", gap:16}}>
      <h2>Your Notes</h2>
      <AddNotes onAdded={handleAdded} />
      <hr />
      {loading ? (
        <p>Loading…</p>
      ) : notes.length === 0 ? (
        <p>No notes yet. Add one!</p>
      ) : (
        <div style={{display:"grid", gap:12, gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))"}}>
          {notes.map((n) => (
            <NoteCard key={n._id || n.id || Math.random()} note={n} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;