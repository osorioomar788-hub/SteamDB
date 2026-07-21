import { useEffect, useState } from 'react';
import { getPriceHistory } from '../api/gamesApi';
import PriceHistoryChart from './PriceHistoryChart';

function ratingClass(rating) {
  if (rating >= 8) return 'rating-good';
  if (rating >= 6) return 'rating-mid';
  return 'rating-low';
}

export default function GameDetailModal({ game, onClose }) {
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [historyError, setHistoryError] = useState('');

  useEffect(() => {
    let active = true;
    setLoadingHistory(true);
    setHistoryError('');
    getPriceHistory(game.id)
      .then((data) => {
        if (active) setHistory(data);
      })
      .catch((err) => {
        if (active) setHistoryError(err.message);
      })
      .finally(() => {
        if (active) setLoadingHistory(false);
      });
    return () => {
      active = false;
    };
  }, [game.id]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>

        <div className="detail-header">
          <img
            src={game.imageUrl || 'https://placehold.co/400x300/1b2838/66c0f4?text=Sin+imagen'}
            alt={game.name}
            className="detail-cover"
          />
          <div className="detail-info">
            <span className="genre-badge">{game.genre}</span>
            <h2>{game.name}</h2>
            <div className="detail-stats">
              <div className="stat">
                <span className="stat-label">Precio actual</span>
                <span className="stat-value">${game.price}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Precio más bajo</span>
                <span className="stat-value">${game.lowestPrice}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Nota</span>
                <span className={`stat-value ${ratingClass(game.rating)}`}>
                  {game.rating} / 10
                </span>
              </div>
            </div>
          </div>
        </div>

        <h3 className="section-title">Historial de precios</h3>
        {loadingHistory && <p className="empty-state">Cargando historial...</p>}
        {!loadingHistory && historyError && <p className="error">{historyError}</p>}
        {!loadingHistory && !historyError && history.length > 0 && (
          <PriceHistoryChart data={history} />
        )}
        {!loadingHistory && !historyError && history.length === 0 && (
          <p className="empty-state">
            Aún no hay historial de precios para este juego. Se va guardando
            automáticamente cada vez que el precio cambia.
          </p>
        )}
      </div>
    </div>
  );
}
