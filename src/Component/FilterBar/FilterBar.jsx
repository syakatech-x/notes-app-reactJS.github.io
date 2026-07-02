import "./FilterBar.css";

export default function FilterBar({ sortBy, onSortChange, onAddedNote }) {
    return (
        <>
            <div className="filterBar">
                <div className="select-area">
                    <label htmlFor="sort">Urutkan dengan</label>
                    <select
                        id="sort"
                        name="sort"
                        value={sortBy}
                        onChange={e => onSortChange(e.target.value)}
                    >
                        <option value="newest">terbaru</option>
                        <option value="oldest">terlama</option>
                        <option value="ascending">A-Z</option>
                        <option value="descending">Z-A</option>
                    </select>
                </div>
                <button className="addNoteButton" onClick={onAddedNote}>
                    +
                </button>
            </div>
        </>
    );
}
