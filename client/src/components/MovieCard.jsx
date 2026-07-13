import { useNavigate } from "react-router-dom";
import {
  Star,
  Calendar,
  Film,
  ArrowRight,
} from "lucide-react";

function MovieCard({ movie }) {

  const navigate = useNavigate();

  const placeholder =
    "https://placehold.co/500x750/18181b/ffffff?text=No+Poster";

  const poster = movie.poster || placeholder;

  return (

    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="
        group
        bg-zinc-900
        rounded-3xl
        overflow-hidden
        border
        border-zinc-800
        hover:border-red-500
        hover:-translate-y-2
        duration-300
        cursor-pointer
      "
    >

      {/* Movie Poster */}

      <img
        src={poster}
        alt={movie.title}
        loading="lazy"
        onError={(e) => {
          e.target.src = placeholder;
        }}
        className="
          w-full
          h-80
          object-cover
          duration-300
          group-hover:scale-105
        "
      />

      <div className="p-5">

        {/* Movie Title */}

        <h2 className="text-xl font-bold text-white line-clamp-2">
          {movie.title}
        </h2>

        {/* Year */}

        <div className="flex items-center gap-2 mt-4 text-zinc-400">

          <Calendar size={16} />

          <span>{movie.year || "Unknown"}</span>

        </div>

        {/* Genre */}

        <div className="flex items-center gap-2 mt-3 text-zinc-400">

          <Film size={16} />

          <span>{movie.genre || "Unknown"}</span>

        </div>

        {/* Rating */}

        <div className="flex items-center gap-2 mt-3">

          <Star
            size={18}
            className="text-yellow-400"
            fill="currentColor"
          />

          <span className="text-white font-semibold">

            {movie.rating || "N/A"}

          </span>

        </div>

        {/* Overview */}

        <p className="text-zinc-400 mt-4 line-clamp-3">

          {movie.overview || "No description available."}

        </p>

        {/* Button */}

        <button
          onClick={(e) => e.stopPropagation()}
          className="
            mt-6
            w-full
            bg-red-600
            hover:bg-red-700
            py-3
            rounded-xl
            flex
            justify-center
            items-center
            gap-2
            font-semibold
            transition
          "
        >

          <ArrowRight size={18} />

          View Details

        </button>

      </div>

    </div>

  );

}

export default MovieCard;