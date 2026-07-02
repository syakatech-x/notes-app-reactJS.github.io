import { useState } from "react";
import "./NoteList.css";

export default function NoteList({ notes, onEditedNote, onDeletedNote }) {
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
                cols="28"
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