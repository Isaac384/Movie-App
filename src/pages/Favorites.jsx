import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6">
        <div className="mt-8">
          <div className="bg-gray-900 p-10 rounded-2xl text-center max-w-lg">

            <div className="text-8xl mb-4">
              ❤️
            </div>

            <h1 className="text-3xl font-bold text-white">
              No tienes favoritos
            </h1>

            <p className="text-gray-400 mt-4">
              Guarda películas en favoritos para
              encontrarlas fácilmente más tarde.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition">
              Explorar películas
            </Link>
          </div>
        </div>  
      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Mis Favoritos
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

        {favorites.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}

      </div>

    </div>
  );
}