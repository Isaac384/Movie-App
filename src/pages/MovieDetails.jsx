import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

import {
  getMovieDetails,
  getMovieVideos,
  getSimilarMovies,
  getMovieCredits,
} from "../services/tmdb";

export default function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [video, setVideo] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    addFavorite,
    removeFavorite,
    favorites,
  } = useContext(FavoritesContext);

  const isFavorite =
    favorites.some(
      (fav) => fav.id === movie?.id
    );

  useEffect(() => {
    window.scrollTo(0, 0);

    const loadMovie = async () => {
      try {
        const movieData = await getMovieDetails(id);
        setMovie(movieData);

        const videoData = await getMovieVideos(id);

        const trailer = videoData.results.find(
          (v) =>
            v.type === "Trailer" &&
            v.site === "YouTube"
        );

        const creditsData =
          await getMovieCredits(id);

        setCast(
          creditsData.cast.slice(0, 12)
        );

        const similarData = await getSimilarMovies(id);

        setSimilarMovies(
          similarData.results.slice(0, 12)
        );

        setVideo(trailer);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-bold">
          Cargando película...
        </h2>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">
          Película no encontrada
        </h2>
      </div>
    );
  }

  return (

    <div className="max-w-7xl mx-auto p-6">
      <div
        className="bg-gray-900 rounded-lg overflow-hidden flex flex-col h-full  "
      >
        <div className="grid md:grid-cols-2 gap-8">

          {/* Poster */}
          <div>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover"
            />
          </div>

          {/* Información */}
          <div>

            <h1 className="text-4xl font-bold mb-4">
              {movie.title}
              
              {/* Boton Favoritos */}
              <button
                onClick={() =>
                  isFavorite
                    ? removeFavorite(movie.id)
                    : addFavorite(movie)
                }
                className="text-3xl"
              >
                {isFavorite ? " ❤️" : " 🤍"}
              </button>
            </h1>

            <p className="text-gray-400 mb-4">
              {movie.tagline}
            </p>

            <p className="mb-6">
              {movie.overview}
            </p>

            <div className="space-y-2">

              <p>
                <strong>📅 Estreno:</strong>{" "}
                {movie.release_date}
              </p>

              <p>
                <strong>⏱️ Duración:</strong>{" "}
                {movie.runtime} min
              </p>

              <p>
                <strong>⭐ Calificación:</strong>{" "}
                {movie.vote_average.toFixed(1)}
              </p>

              <p>
                <strong>🎭 Géneros:</strong>{" "}
                {movie.genres
                  ?.map((genre) => genre.name)
                  .join(", ")}
              </p>

              <p>
                <strong>🌎 Idioma:</strong>{" "}
                {movie.original_language.toUpperCase()}
              </p>

              <p>
                <strong>🔥 Popularidad:</strong>{" "}
                {Math.round(movie.popularity)}
              </p>

            </div>

          </div>

        </div>

        {/* Reparto Principal */}
        <div className="mt-2">
          {cast.length > 0 && (
            <>
              <h2 className="text-3xl font-bold mt-10 mb-6">
                Reparto Principal
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

                {cast.map((actor) => (

                  <div
                    key={actor.id}
                    className="bg-gray-900 rounded-lg overflow-hidden text-center"
                  >
                    <img
                      src={
                        actor.profile_path
                          ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                          : "https://via.placeholder.com/300x450?text=Sin+Foto"
                      }
                      alt={actor.name}
                      className="w-full aspect-[2/3] object-cover"
                    />

                    <div className="p-3">

                      <h3 className="font-semibold text-white">
                        {actor.name}
                      </h3>

                      <p className="text-gray-400 text-sm">
                        {actor.character}
                      </p>

                    </div>

                  </div>

                ))}

              </div>
            </>
          )}
        </div>
        {/* Trailer */}
        {video && (
          <div className="mt-2">

            <h2 className="text-3xl font-bold mb-4">
              Trailer
            </h2>

            <div className="aspect-video">
              <iframe
                className="w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${video.key}`}
                title="Trailer"
                allowFullScreen
              />
            </div>

          </div>
        )}

        {/* Peliculas similares */}
        <div className="mt-2">
          {similarMovies.length > 0 && (
            <>
              <h2 className="text-3xl font-bold mt-12 mb-6">
                Películas Similares
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

                {similarMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                  />
                ))}

              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}