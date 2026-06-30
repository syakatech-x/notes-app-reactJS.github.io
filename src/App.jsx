import { useState, useReducer, useRef } from "react";
import Header from "./Component/Header/Header";
import FilterBar from "./Component/FilterBar/FilterBar";
import NoteList from "./Component/NoteList/NoteList";
import { notesReducer, initialData } from "./Component/NotesReducer"
import "./App.css";

export default function App() {
    const [notes, dispatch] = useReducer(notesReducer, initialData);
    const [sortBy, setSortBy] = useState("newest");
    const nextIdRef = useRef(4);

    const sortedNotes = [...notes].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return b.id - a.id;
            case "oldest":
                return a.id - b.id;
            case "ascending":
                return a.text.localeCompare(b.text);
            case "descending":
                return b.text.localeCompare(a.text);
            default:
                return 0;
        }
    });

    function addNote() {
        dispatch({
            type: "ADD_NOTE",
            nextId: nextIdRef.current++
        });
    }

    function editNote(updatedNote) {
        dispatch({
            type: "EDIT_NOTE",
            updatedNote: updatedNote
        });
    }

    function deleteNote(noteId) {
        dispatch({
            type: "DELETE_NOTE",
            id: noteId
        });
    }

    return (
        <>
            <div className="App">
                <main className="container">
                    <Header />
                    <FilterBar
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                        onAddedNote={addNote}
                    />
                    <NoteList
                        notes={sortedNotes}
                        onEditedNote={editNote}
                        onDeletedNote={deleteNote}
                    />
                </main>
            </div>
        </>
    );
}