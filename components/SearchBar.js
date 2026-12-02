'use client';

// Controlled input: the parent (Store) owns the text, this just displays it
// and reports changes back up through the onFilterTextChange prop.
export default function SearchBar({ filterText, onFilterTextChange }) {
  return (
    <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Search products..."
        value={filterText}
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
    </form>
  );
}
