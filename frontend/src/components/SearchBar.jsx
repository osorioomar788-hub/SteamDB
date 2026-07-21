export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Escribe para filtrar por nombre... (ej. 'zelda', 'fifa')"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="search-bar"
    />
  );
}
