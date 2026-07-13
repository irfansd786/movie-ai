import { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Search,
  ArrowRight,
  Film,
  Star,
  TrendingUp,
  Bot,
} from "lucide-react";

import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

function Home({ searchQuery, category }) {

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, category]);

  useEffect(() => {
    fetchMovies();
  }, [page, searchQuery, category]);

  async function fetchMovies() {

    setLoading(true);

    try {

      let url = `http://localhost:3001/api/movies?page=${page}`;

      if (searchQuery.trim() !== "") {

        url =
          `http://localhost:3001/api/movies/search?name=${encodeURIComponent(
            searchQuery
          )}&page=${page}`;

      } else {

        switch (category) {

          case "popular":
            url = `http://localhost:3001/api/movies/popular?page=${page}`;
            break;

          case "top-rated":
            url = `http://localhost:3001/api/movies/top-rated?page=${page}`;
            break;

          case "upcoming":
            url = `http://localhost:3001/api/movies/upcoming?page=${page}`;
            break;

          default:
            url = `http://localhost:3001/api/movies?page=${page}`;

        }

      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to fetch movies.");
      }

      const data = await response.json();

      setMovies(data.movies || []);

      setTotalPages(data.totalPages || 1);

    } catch (err) {

      console.error(err);

      setMovies([]);

      setTotalPages(1);

    } finally {

      setLoading(false);

    }

  }

  const averageRating = useMemo(() => {

    if (!movies.length) return 0;

    const total = movies.reduce(
      (sum, movie) => sum + Number(movie.rating || 0),
      0
    );

    return (total / movies.length).toFixed(1);

  }, [movies]);

  const genres = useMemo(() => {

    const list = new Set();

    movies.forEach((movie) => {

      if (movie.genre) {

        movie.genre
          .split(",")

          .forEach((g) => list.add(g.trim()));

      }

    });

    return [...list].slice(0, 8);

  }, [movies]);

  if (loading) {

    return (

      <div className="min-h-screen bg-black flex justify-center items-center">

        <h1 className="text-5xl font-black text-white animate-pulse">

          Loading Movies...

        </h1>

      </div>

    );

  }

  return (

    <main className="min-h-screen bg-black text-white">

      {/* HERO */}

      <section
        className="
        relative
        overflow-hidden
        min-h-[750px]
        flex
        items-center
        px-8
        md:px-16
        xl:px-24
        bg-gradient-to-br
        from-black
        via-zinc-950
        to-red-950
      "
      >

        {/* Glow */}

        <div
          className="
          absolute
          right-[-250px]
          top-[-200px]
          h-[600px]
          w-[600px]
          rounded-full
          bg-red-600/20
          blur-3xl
        "
        />

        <div className="relative z-10 max-w-4xl">

          <span
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-red-600/20
            border
            border-red-500/40
            px-5
            py-2
            text-red-300
          "
          >

            <Sparkles size={18} />

            AI Powered Movie Platform

          </span>

          <h1
            className="
            mt-8
            text-6xl
            md:text-8xl
            font-black
            leading-none
          "
          >

            Discover

            <br />

            Amazing Movies

          </h1>

          <p
            className="
            mt-8
            text-zinc-300
            text-xl
            leading-9
            max-w-3xl
          "
          >

            Search thousands of movies,

            discover top-rated films,

            explore genres,

            and get AI-powered recommendations.

          </p>

          <div
            className="
            flex
            flex-wrap
            gap-5
            mt-10
          "
          >

            <button
              className="
              bg-red-600
              hover:bg-red-700
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-2
              font-bold
            "
            >

              <Search size={20} />

              Explore Movies

            </button>

            <button
              className="
              border
              border-zinc-700
              hover:border-red-500
              hover:bg-red-500/10
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-2
            "
            >

              <Bot size={20} />

              Ask Movie AI

            </button>

          </div>

        </div>

      </section>
            

      {/* ==========================================
          MOVIES HEADER
      ========================================== */}

      <section
        className="
        mt-24
        px-8
        md:px-16
        xl:px-24
        "
      >

        <div
          className="
          flex
          flex-col
          lg:flex-row
          justify-between
          items-start
          lg:items-center
          gap-6
          "
        >

          <div>

            <h2
              className="
              text-5xl
              font-black
              "
            >

              {searchQuery
                ? `Search : "${searchQuery}"`
                : "Latest Movies"}

            </h2>

            <p
              className="
              mt-3
              text-zinc-400
              "
            >

              Discover the latest movies from your collection.

            </p>

          </div>

          <div
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            px-6
            py-4
            "
          >

            <p className="text-zinc-500">

              Showing

            </p>

            <h2
              className="
              text-3xl
              font-black
              mt-2
              "
            >

              {movies.length}

            </h2>

          </div>

        </div>

      </section>
            {/* ==========================================
              MOVIE GRID
      ========================================== */}

      <section
        className="
        mt-16
        px-8
        md:px-16
        xl:px-24
      "
      >

        {movies.length === 0 ? (

          <div
            className="
            rounded-3xl
            border
            border-zinc-800
            bg-zinc-900
            py-32
            text-center
            "
          >

            <Film
              size={70}
              className="
              mx-auto
              text-zinc-600
              "
            />

            <h2
              className="
              mt-8
              text-4xl
              font-black
              "
            >

              No Movies Found

            </h2>

            <p
              className="
              mt-5
              text-zinc-400
              text-lg
              "
            >

              Try another search or category.

            </p>

          </div>

        ) : (

          <>

            <div
              className="
              grid
              grid-cols-1
              sm:grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-5
              gap-8
              "
            >

              {movies.map((movie) => (

                <MovieCard

                  key={movie.id}

                  movie={movie}

                />

              ))}

            </div>

            {/* Pagination */}

            <div className="mt-16">

              <Pagination

                page={page}

                totalPages={totalPages}

                setPage={setPage}

              />

            </div>

          </>

        )}

      </section>
{/* ==========================================
        AI RECOMMENDATION SECTION
========================================== */}

<section
  className="
    mt-24
    px-8
    md:px-16
    xl:px-24
  "
>

<div
  className="
    rounded-[35px]

    bg-gradient-to-r

    from-zinc-950

    via-red-700

    to-red-500

    overflow-hidden

    p-10

    lg:p-14
  "
>

<div
className="
grid

lg:grid-cols-2

gap-12

items-center
"
>

{/* Left */}

<div className="relative z-10 max-w-xl">

  <div
    className="
      inline-flex
      items-center
      gap-3

      bg-white/10

      backdrop-blur

      px-5

      py-3

      rounded-full

      border

      border-white/20
    "
  >

    <Bot size={22} />

    <span className="font-semibold text-lg">
      Movie AI Assistant
    </span>

  </div>

  <h2
    className="
      mt-8

      text-5xl

      font-black

      leading-tight
    "
  >
    Find movies with AI
  </h2>

  <p
    className="
      mt-5

      text-red-100

      text-lg

      leading-8
    "
  >
    Discover movies, compare ratings, explore genres,
    and get AI-powered recommendations instantly.
  </p>

  <div
    className="
      mt-10

      flex

      gap-4
    "
  >

    <button
      className="
        px-8

        py-4

        rounded-2xl

        bg-white

        text-red-600

        font-bold

        hover:scale-105

        transition
      "
    >
      🤖 Ask AI
    </button>

    <button
      className="
        px-8

        py-4

        rounded-2xl

        border

        border-white/30

        hover:bg-white/10

        transition
      "
    >
      🎬 Browse
    </button>

  </div>

</div>
      

      

    </div>

  </div>

</section>
            {/* ==========================================
            QUICK INSIGHTS
      ========================================== */}

      <section
        className="
        mt-24
        px-8
        md:px-16
        xl:px-24
      "
      >

        <div className="grid lg:grid-cols-2 gap-8">

      
          

          {/* AI Tips */}

         

        </div>

      </section>

     

      {/* ==========================================
            FOOTER
      ========================================== */}

      <footer
        className="
        mt-24
        border-t
        border-zinc-800
        px-8
        md:px-16
        xl:px-24
        py-16
        "
      >

        <div
          className="
          flex
          flex-col
          lg:flex-row
          justify-between
          gap-12
          "
        >

          <div>

            <h2
              className="
              text-5xl
              font-black
              text-red-500
              "
            >
              🎬 MovieAI
            </h2>

            <p
              className="
              mt-6
              text-zinc-400
              leading-8
              max-w-md
              "
            >
              Explore your movie collection,
              discover new films,
              and get AI-powered recommendations
              using your MovieGenre dataset.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-12">

            <div>

              <h3 className="font-bold text-xl mb-5">
                Explore
              </h3>

              <div className="space-y-3 text-zinc-400">

                <p>Home</p>

                <p>Genres</p>

                <p>Top Rated</p>

                <p>Movie AI</p>

              </div>

            </div>

            <div>

              <h3 className="font-bold text-xl mb-5">
                Platform
              </h3>

              <div className="space-y-3 text-zinc-400">

                <p>React</p>

                <p>Express</p>

                <p>OpenRouter AI</p>

                <p>Tailwind CSS</p>

              </div>

            </div>

          </div>

        </div>

        <div
          className="
          border-t
          border-zinc-800
          mt-14
          pt-8
          text-center
          text-zinc-500
          "
        >

          © 2026 MovieAI • Built with ❤️ using React, Express & AI

        </div>

      </footer>

    </main>

  );

}

export default Home;
