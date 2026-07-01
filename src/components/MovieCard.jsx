import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const {
  addFavorite,
  removeFavorite,
  favorites
} = useContext(FavoritesContext);

  const isFavorite =
  favorites.some(
    fav => fav.id === movie.id
  );

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition">
        <img
          src={imageUrl}
          alt={movie.title}
          className="w-full"
        />

        <div className="p-2">

          <h2 className="text-white font-semibold text-sm min-h-[48px] line-clamp-2">
            {movie.title}
          </h2>

          <p className="text-gray-400 text-xs">
            ⭐ {movie.vote_average}
          </p>

          {
            isFavorite ? (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removeFavorite(movie.id);
                }}
                className="bg-gray-700 text-white px-2 py-1 rounded mt-2 w-full"
              >
                Quitar
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  addFavorite(movie);
                }}
                className="bg-red-600 text-white px-2 py-1 rounded mt-2 w-full"
              >
                ❤️ Favorito
              </button>
            )
          }

        </div>
        
      </div>
    </Link>
  );
}