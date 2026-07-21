import { useEffect, useState, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import PriceFilter from './components/PriceFilter';
import Pagination from './components/Pagination';
import GameList from './components/GameList';
import GameForm from './components/GameForm';
import GameDetailModal from './components/GameDetailModal';
import { getGames, createGame, updateGame, deleteGame } from './api/gamesApi';

const LIMIT = 10;

export default function App() {
  const [games, setGames] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [order, setOrder] = useState('ASC');
  const [page, setPage] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [viewingGame, setViewingGame] = useState(null);
  const [error, setError] = useState('');

  const loadGames = useCallback(async () => {
    try {
      const result = await getGames({
        search,
        minPrice,
        maxPrice,
        sortBy,
        order,
        page,
        limit: LIMIT,
      });
      setGames(result.data);
      setTotalPages(result.totalPages);
      setTotal(result.total);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }, [search, minPrice, maxPrice, sortBy, order, page]);

  // Filtro en vivo: cada letra/cambio de filtro vuelve a pedir al backend.
  // El pequeño debounce (250ms) evita disparar una petición por cada tecla.
  useEffect(() => {
    const timeout = setTimeout(() => {
      loadGames();
    }, 250);
    return () => clearTimeout(timeout);
  }, [loadGames]);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function handlePriceChange({ minPrice: newMin, maxPrice: newMax }) {
    setMinPrice(newMin);
    setMaxPrice(newMax);
    setPage(1);
  }

  function handleSort(field) {
    if (sortBy === field) {
      setOrder((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      setSortBy(field);
      setOrder('ASC');
    }
    setPage(1);
  }

  async function handleCreateOrUpdate(data) {
    try {
      if (editingGame) {
        await updateGame(editingGame.id, data);
      } else {
        await createGame(data);
      }
      setShowForm(false);
      setEditingGame(null);
      loadGames();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (window.confirm('¿Seguro que quieres eliminar este juego?')) {
      try {
        await deleteGame(id);
        loadGames();
      } catch (err) {
        setError(err.message);
      }
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>SteamDB</h1>
        <p className="subtitle">
          Catálogo de {total} juego{total === 1 ? '' : 's'} · precios, ofertas y notas
        </p>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <SearchBar value={search} onChange={handleSearchChange} />
        <PriceFilter minPrice={minPrice} maxPrice={maxPrice} onChange={handlePriceChange} />
        <button
          className="primary"
          onClick={() => {
            setEditingGame(null);
            setShowForm(true);
          }}
        >
          + Nuevo juego
        </button>
      </div>

      <div className="table-card">
        <GameList
          games={games}
          sortBy={sortBy}
          order={order}
          onSort={handleSort}
          onRowClick={setViewingGame}
          onEdit={(game) => {
            setEditingGame(game);
            setShowForm(true);
          }}
          onDelete={handleDelete}
        />
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {showForm && (
        <GameForm
          initialData={editingGame}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => {
            setShowForm(false);
            setEditingGame(null);
          }}
        />
      )}

      {viewingGame && (
        <GameDetailModal game={viewingGame} onClose={() => setViewingGame(null)} />
      )}
    </div>
  );
}
