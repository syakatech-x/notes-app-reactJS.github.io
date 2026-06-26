import { useState, useRef } from "react";
import "./App.css";

function Header() {
    return (
        <>
            <header>
                <h1>Notes App</h1>
            </header>
        </>
    );
}

function FilterBar({ sortBy, onSortChange, onAddedNote }) {
    const nextIdRef = useRef(4);
    return (
        <>
            <div className="filterBar">
                <label htmlFor="sort">Urutkan dengan</label>
                <select 
                  id="sort" 
                  name="sort" 
                  value={sortBy}
                  onChange={e => onSortChange(e.target.value)} >
                    <option value="newest">terbaru</option>
                    <option value="oldest">terlama</option>
                    <option value="ascending">A-Z</option>
                    <option value="descending">Z-A</option>
                </select>
                <button
                    className="addNoteButton"
                    onClick={() => {
                        onAddedNote({
                            id: nextIdRef.current++,
                            text: "Catat ide gilamu disini..."
                        });
                    }}
                >
                    +
                </button>
            </div>
        </>
    );
}

function NoteList({ notes, onEditedNote, onDeletedNote }) {
    const noteList = notes.map(note => {
        return (
            <NoteItem
                key={note.id}
                note={note}
                onEditedNote={onEditedNote}
                onDeletedNote={onDeletedNote}
            />
        );
    });
    return (
        <>
            <ul className="noteList">{noteList}</ul>
        </>
    );
}

function NoteItem({ note, onEditedNote, onDeletedNote }) {
    const [isEdit, setIsEdit] = useState(false);

    let textContent;
    const textEditBtn = isEdit ? "💾" : "✏️";

    if (isEdit) {
        textContent = (
            <textarea
                rows="6"
                cols="35"
                placeholder="Tulis idemu disini..."
                value={note.text}
                onChange={e => {
                    onEditedNote({
                        ...note,
                        text: e.target.value
                    });
                }}
            />
        );
    } else {
        textContent = <p>{note.text}</p>;
    }

    return (
        <>
            <li className="noteItem">
                {textContent}
                <div className="groupBtn">
                    <button
                        className="editBtn"
                        onClick={() => setIsEdit(!isEdit)}
                    >
                        {textEditBtn}
                    </button>
                    <button
                        className="delBtn"
                        disabled={isEdit}
                        onClick={() => onDeletedNote(note.id)}
                    >
                        🗑️
                    </button>
                </div>
            </li>
        </>
    );
}

export default function App() {
    const [notes, setNotes] = useState(initialData);
    const [sortBy, setSortBy] = useState("newest");

    const sortedNotes = [...notes].sort((a,b) => {
      switch(sortBy) {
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

    function addNote(newNote) {
        setNotes([newNote, ...notes]);
    }

    function editNote(noteEdited) {
        setNotes(
            notes.map(n => {
                if (n.id === noteEdited.id) {
                    return noteEdited;
                } else {
                    return n;
                }
            })
        );
    }

    function deleteNote(noteId) {
        setNotes(notes.filter(n => n.id !== noteId));
    }

    return (
        <>
            <div className="App">
                <main className="container">
                    <Header />
                    <FilterBar 
                      sortBy={sortBy}
                      onSortChange={setSortBy}
                      onAddedNote={addNote} />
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

const initialData = [
    {
        id: 3,
        text: "Besaran fisika adalah sifat sifat benda yang dapat diukur seperti panjang sebuah meja, massa kantong berisi beras, lama waktu pertandingan dan lain lain."
    },
    {
        id: 2,
        text: "Javascript adalah bahasa pemograman yang paling populer di dunia."
    },
    {
        id: 1,
        text: "Frontend developer adalah seorang pengembang yang berfokus pada tampilan ui atau bagaimana data ditampilkan."
    }
];
