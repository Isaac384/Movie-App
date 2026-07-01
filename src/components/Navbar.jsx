import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function Navbar() {
  const { favorites } =
  useContext(FavoritesContext);

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <Link
        to="/"
        className="text-xl font-bold"
      >
        🎬 MovieApp
      </Link>

      <Link
        to="/favorites"
        className="hover:text-red-400"
      >
        ❤️ {favorites.length}
      </Link>
    </nav>
  );
}