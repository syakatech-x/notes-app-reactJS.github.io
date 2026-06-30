export function notesReducer(notes, action) {
    switch (action.type) {
        case "ADD_NOTE": {
            return [
                {
                    id: action.nextId,
                    text: "tulis idemu disini..."
                },
                ...notes
            ];
        }
        case "EDIT_NOTE": {
            return notes.map(n => {
                if (n.id === action.updatedNote.id) {
                    return action.updatedNote;
                } else {
                    return n;
                }
            });
        }
        case "DELETE_NOTE": {
            return notes.filter(n => n.id !== action.id);
        }
        default: {
            throw Error(`Unknown action: ${action.type}`);
        }
    }
}

export const initialData = [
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