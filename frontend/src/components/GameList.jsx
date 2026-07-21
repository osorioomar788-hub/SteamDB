const COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Nombre' },
  { key: 'genre', label: 'Género' },
  { key: 'price', label: 'Precio' },
  { key: 'lowestPrice', label: 'Precio más bajo' },
  { key: 'rating', label: 'Nota' },
];

function ratingClass(rating) {
  if (rating >= 8) return 'rating-good';
  if (rating >= 6) return 'rating-mid';
  return 'rating-low';
}

export default function GameList({ games, sortBy, order, onSort, onRowClick, onEdit, onDelete }) {
  if (games.length === 0) {
    return <p className="empty-state">No se encontraron juegos con ese filtro.</p>;
  }

  function arrowFor(key) {
    if (sortBy !== key) return '';
    return order === 'ASC' ? ' ▲' : ' ▼';
  }

  return (
    <table className="game-table">
      <thead>
        <tr>
          {COLUMNS.map((col) => (
            <th key={col.key} className="sortable" onClick={() => onSort(col.key)}>
              {col.label}
              {arrowFor(col.key)}
            </th>
          ))}
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {games.map((game) => (
          <tr key={game.id} className="game-row" onClick={() => onRowClick(game)}>
            <td>{game.id}</td>
            <td>{game.name}</td>
            <td>{game.genre}</td>
            <td>${game.price}</td>
            <td>${game.lowestPrice}</td>
            <td>
              <span className={`rating-badge ${ratingClass(game.rating)}`}>{game.rating}</span>
            </td>
            <td className="actions" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => onEdit(game)}>Editar</button>
              <button className="danger" onClick={() => onDelete(game.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
