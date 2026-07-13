import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Star,
  Film,
} from "lucide-react";

function MovieDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchMovie();

  }, [id]);

  async function fetchMovie() {

    setLoading(true);

    try {

      const response = await fetch(
        `http://localhost:3001/api/movies/${id}`
      );

      if (!response.ok) {
        throw new Error("Movie not found");
      }

      const data = await response.json();

      setMovie(data);

    } catch (err) {

      console.error(err);

      setMovie(null);

    } finally {

      setLoading(false);

    }

  }

  if (loading) {

    return (

      <div
        className="
          min-h-screen
          bg-black
          flex
          justify-center
          items-center
        "
      >

        <h1
          className="
            text-5xl
            text-white
            font-black
            animate-pulse
          "
        >

          Loading Movie...

        </h1>

      </div>

    );

  }

  if (!movie) {

    return (

      <div
        className="
          min-h-screen
          bg-black
          flex
          flex-col
          justify-center
          items-center
          text-white
        "
      >

        <h1
          className="
            text-5xl
            font-black
          "
        >

          Movie Not Found

        </h1>

        <button

          onClick={() => navigate("/")}

          className="
            mt-8
            bg-red-600
            hover:bg-red-700
            px-8
            py-3
            rounded-xl
            transition
          "
        >

          Back To Home

        </button>

      </div>

    );

  }

  return (

    <main
      className="
        min-h-screen
        bg-black
        text-white
      "
    >

      {/* HERO SECTION */}
      <section
  className="
    relative
    overflow-hidden
    min-h-[500px]
    bg-gradient-to-br
    from-zinc-950
    via-black
    to-red-950
    px-8
    md:px-16
    xl:px-24
    flex
    items-center
  "
>

  {/* Back Button */}

  <button
    onClick={() => navigate(-1)}
    className="
      absolute
      top-8
      left-8
      z-20

      flex
      items-center
      gap-2

      bg-zinc-900/80

      px-5

      py-3

      rounded-xl

      hover:bg-red-600

      transition
    "
  >

    <ArrowLeft size={20} />

    Back

  </button>

  {/* Decorative Circle */}

  <div
    className="
      absolute

      right-[-120px]

      top-[-120px]

      w-[420px]

      h-[420px]

      rounded-full

      bg-red-600/20

      blur-3xl
    "
  />

  {/* Left */}

  <div
    className="
      max-w-4xl
      relative
      z-10
    "
  >

    <span
      className="
        inline-block

        bg-red-600

        px-4

        py-2

        rounded-full

        text-sm

        font-semibold
      "
    >

      🎬 Movie Details

    </span>

    <h1
      className="
        mt-6

        text-6xl

        font-black

        leading-tight
      "
    >

      {movie.title}

    </h1>

    <div
      className="
        flex

        flex-wrap

        gap-6

        mt-8

        text-zinc-300
      "
    >

      <div
        className="
          flex

          items-center

          gap-2
        "
      >

        <Star
          size={18}
          className="text-yellow-400"
          fill="currentColor"
        />

        <span>

          {movie.rating}

        </span>

      </div>

      <div
        className="
          flex

          items-center

          gap-2
        "
      >

        <CalendarDays size={18} />

        <span>

          {movie.year}

        </span>

      </div>

      <div
        className="
          flex

          items-center

          gap-2
        "
      >

        <Film size={18} />

        <span>

          {movie.genre}

        </span>

      </div>

    </div>

    <p
      className="
        mt-10

        text-lg

        leading-9

        text-zinc-300

        max-w-3xl
      "
    >

      {movie.overview}

    </p>

    <div
      className="
        mt-10

        flex

        gap-5

        flex-wrap
      "
    >

      <button
        className="
          bg-red-600

          hover:bg-red-700

          px-8

          py-4

          rounded-xl

          font-semibold

          transition
        "
      >

        ⭐ Add to Favorites

      </button>

      <button
        className="
          border

          border-zinc-700

          hover:border-red-500

          px-8

          py-4

          rounded-xl

          transition
        "
      >

        🤖 Ask Movie AI

      </button>

    </div>

  </div>

</section>

{/* ==========================================
    MOVIE INFORMATION
========================================== */}
<section
  className="
    max-w-7xl
    mx-auto
    px-8
    py-16
  "
>

  <div
    className="
      grid
      lg:grid-cols-3
      gap-8
    "
  >

    {/* Overview */}

    <div
      className="
        lg:col-span-2
        bg-zinc-900
        rounded-3xl
        p-8
        border
        border-zinc-800
      "
    >

      <h2
        className="
          text-3xl
          font-black
          mb-6
        "
      >
        📖 Story Overview
      </h2>

      <p
        className="
          text-zinc-300
          leading-9
          text-lg
        "
      >
        {movie.overview || "No overview available."}
      </p>

    </div>

    {/* Movie Stats */}

    <div
      className="
        space-y-6
      "
    >

      <div
        className="
          bg-zinc-900
          rounded-3xl
          p-6
          border
          border-zinc-800
        "
      >

        <p className="text-zinc-500">
          ⭐ Rating
        </p>

        <h2
          className="
            text-5xl
            font-black
            mt-4
            text-yellow-400
          "
        >
          {movie.rating}
        </h2>

      </div>

      <div
        className="
          bg-zinc-900
          rounded-3xl
          p-6
          border
          border-zinc-800
        "
      >

        <p className="text-zinc-500">
          🎬 Genre
        </p>

        <h2
          className="
            text-3xl
            font-bold
            mt-4
          "
        >
          {movie.genre}
        </h2>

      </div>

      <div
        className="
          bg-zinc-900
          rounded-3xl
          p-6
          border
          border-zinc-800
        "
      >

        <p className="text-zinc-500">
          📅 Release Year
        </p>

        <h2
          className="
            text-3xl
            font-bold
            mt-4
          "
        >
          {movie.year}
        </h2>

      </div>

    </div>

  </div>

  {/* AI Recommendation Banner */}

  <section
    className="
      mt-20
    "
  >

    <div
      className="
        rounded-[35px]
        overflow-hidden
        bg-gradient-to-r
        from-zinc-900
        via-red-700
        to-red-500
        p-12
      "
    >

      <span
        className="
          uppercase
          tracking-[4px]
          text-red-100
          font-semibold
        "
      >
        Powered by AI
      </span>

      <h2
        className="
          mt-5
          text-5xl
          font-black
        "
      >
        Ask AI About
        <br />
        {movie.title}
      </h2>

      <p
        className="
          mt-6
          max-w-3xl
          text-red-100
          leading-8
          text-lg
        "
      >
        Ask Movie AI to explain the story,
        recommend similar movies,
        describe the ending without spoilers,
        or answer any questions about this movie.
      </p>

      <button
        className="
          mt-10
          bg-white
          text-red-600
          px-8
          py-4
          rounded-2xl
          font-bold
          hover:scale-105
          transition
        "
      >
        🤖 Open Movie AI
      </button>

    </div>

  </section>

  {/* Footer */}

  <footer
    className="
      mt-24
      border-t
      border-zinc-800
      pt-10
      text-center
    "
  >

    <h2
      className="
        text-3xl
        font-black
      "
    >
      🎬 Movie AI
    </h2>

    <p
      className="
        mt-4
        text-zinc-500
        leading-7
        max-w-2xl
        mx-auto
      "
    >
      Built with React, Express,
      AI and your MovieGenre dataset.
    </p>

    <p
      className="
        mt-8
        text-zinc-600
      "
    >
      © 2026 Movie AI. All Rights Reserved.
    </p>

  </footer>

</section>

</main>

);

}

export default MovieDetails;