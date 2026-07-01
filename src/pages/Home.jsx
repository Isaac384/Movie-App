import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getGenres,
  getMoviesByGenre,
  searchMovies,
} from "../services/tmdb";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import MovieSkeleton from "../components/MovieSkeleton";

export default function Home() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);

  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("popular");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");

  const loadMovies = async (currentPage = 1) => {
  try {
    setLoading(true);

    let data;

    if (selectedGenre) {
      data = await getMoviesByGenre(
        selectedGenre,
        currentPage
      );
    } else {
      switch (category) {
        case "topRated":
          data = await getTopRatedMovies(currentPage);
          break;

        case "upcoming":
          data = await getUpcomingMovies(currentPage);
          break;

        default:
          data = await getPopularMovies(currentPage);
      }
    }

    setMovies(data.results);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    setPage(1);
    loadMovies(1);
  }, [category, selectedGenre]);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadMovies(1);
      return;
    }

    try {
      setLoading(true);

      const data = await searchMovies(query);

      setMovies(data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    try {
      setLoadingMore(true);

      const nextPage = page + 1;

      let data;

if (selectedGenre) {
  data = await getMoviesByGenre(
    selectedGenre,
    nextPage
  );
} else {
  switch (category) {
    case "topRated":
      data = await getTopRatedMovies(nextPage);
      break;

    case "upcoming":
      data = await getUpcomingMovies(nextPage);
      break;

    default:
      data = await getPopularMovies(nextPage);
  }
}

      setMovies((prevMovies) => [
        ...prevMovies,
        ...data.results,
      ]);

      setPage(nextPage);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const loadFeaturedMovie = async () => {
      try {
        const data = await getPopularMovies();

        if (data.results.length > 0) {
          const randomIndex = Math.floor(
            Math.random() * data.results.length
          );

          setFeaturedMovie(
            data.results[randomIndex]
          );
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadFeaturedMovie();
  }, []);

  useEffect(() => {
  const loadGenres = async () => {
    try {
      const data = await getGenres();
      setGenres(data.genres);
    } catch (error) {
      console.error(error);
    }
  };

  loadGenres();
}, []);

  return (
    <div className="p-6">

      {/* Banner */}
      {featuredMovie && (
        <div
          onClick={() => navigate(`/movie/${featuredMovie.id}`)}
          className="relative h-[550px] rounded-xl overflow-hidden mb-8 cursor-pointer transition hover:scale-[1.01]"
          style={{
            backgroundImage: `url(
        https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}
      )`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}

        >
          <div className="absolute top-4 right-4 z-20">

            <span className="bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              Ver detalles
            </span>

          </div>
          {/* Degradado */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

          {/* Oscurecer parte inferior */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          {/* Contenido */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-2xl px-12 md:px-20">

              <h1 className="text-5xl md:text-7xl font-extrabold text-white">
                {featuredMovie.title}
              </h1>

              <p className="text-white text-lg mt-6 line-clamp-4">
                {featuredMovie.overview}
              </p>

            </div>
          </div>
        </div>
      )}

      {/* Buscador */}
      <SearchBar onSearch={handleSearch} />

      {/* Categorías */}
      <div className="flex justify-center gap-4 my-6 flex-wrap">

        <button
          onClick={() => setCategory("popular")}
          className={`px-4 py-2 rounded-lg transition ${category === "popular"
            ? "bg-red-600 text-white"
            : "bg-gray-800 text-white"
            }`}
        >
          Populares
        </button>

        <button
          onClick={() => setCategory("topRated")}
          className={`px-4 py-2 rounded-lg transition ${category === "topRated"
            ? "bg-red-600 text-white"
            : "bg-gray-800 text-white"
            }`}
        >
          Mejor Valoradas
        </button>

        <button
          onClick={() => setCategory("upcoming")}
          className={`px-4 py-2 rounded-lg transition ${category === "upcoming"
            ? "bg-red-600 text-white"
            : "bg-gray-800 text-white"
            }`}
        >
          Próximamente
        </button>

      </div>

      {/* Generos */}
      <div className="flex justify-center my-6">

  <select
    value={selectedGenre}
    onChange={(e) =>
      setSelectedGenre(e.target.value)
    }
    className="
      bg-gray-800
      text-white
      px-4
      py-2
      rounded-lg
      border
      border-gray-700
    "
  >

    <option value="">
      Todos los géneros
    </option>

    {genres.map((genre) => (
      <option
        key={genre.id}
        value={genre.id}
      >
        {genre.name}
      </option>
    ))}

  </select>

</div>

      {/* Título */}
      <h1 className="text-3xl font-bold mb-6">

        {category === "popular" &&
          "Películas Populares"}

        {category === "topRated" &&
          "Películas Mejor Valoradas"}

        {category === "upcoming" &&
          "Próximos Estrenos"}

      </h1>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[...Array(12)].map((_, index) => (
            <MovieSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}

      {/* Cargar más */}
      {!loading && movies.length > 0 && (
        <div className="flex justify-center mt-8">

          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="
              bg-red-600
              hover:bg-red-700
              text-white
              px-6
              py-3
              rounded-lg
              transition
              disabled:opacity-50
            "
          >
            {loadingMore
              ? "Cargando..."
              : "Cargar más"}
          </button>

        </div>
      )}

    </div>
  );
}