import { useState, useEffect } from "react";
import {
  Search,
  X,
  Clock,
  Sparkles,
} from "lucide-react";

function SearchBar({ onSearch }) {

  const [query, setQuery] = useState("");

  const [history, setHistory] = useState([]);

  const [focused, setFocused] = useState(false);

  const quickGenres = [
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Animation",
    "Crime",
  ];

  /* ==========================
      LOAD HISTORY
  ========================== */

  useEffect(() => {

    const saved =
      JSON.parse(localStorage.getItem("movie_history")) || [];

    setHistory(saved);

  }, []);

  /* ==========================
      CTRL + K
  ========================== */

  useEffect(() => {

    function shortcut(e) {

      if (e.ctrlKey && e.key === "k") {

        e.preventDefault();

        document.getElementById("movie-search")?.focus();

      }

    }

    window.addEventListener("keydown", shortcut);

    return () =>
      window.removeEventListener("keydown", shortcut);

  }, []);

  /* ==========================
      SEARCH
  ========================== */

  function search(text) {

    if (!text.trim()) return;

    onSearch(text);

    const updated = [

      text,

      ...history.filter(item => item !== text),

    ].slice(0, 6);

    setHistory(updated);

    localStorage.setItem(

      "movie_history",

      JSON.stringify(updated)

    );

  }

  function handleSubmit(e) {

    e.preventDefault();

    search(query);

  }

  function clearSearch() {

    setQuery("");

    onSearch("");

  }
    return (

    <div className="relative">

      {/* ================= SEARCH BAR ================= */}

      <form
        onSubmit={handleSubmit}
        className="
        flex
        items-center
        gap-3
      "
      >

        <div
          className={`
          relative
          transition-all
          duration-300

          ${
            focused
              ? "scale-105"
              : ""
          }
        `}
        >

          {/* Search Icon */}

          <Search
            size={19}
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-zinc-400
          "
          />

          {/* Input */}

          <input

            id="movie-search"

            value={query}

            onFocus={() => setFocused(true)}

            onBlur={() =>

              setTimeout(
                () => setFocused(false),
                200
              )

            }

            onChange={(e)=>setQuery(e.target.value)}

            placeholder="Search movies, genres..."

            className="
            w-[320px]

            xl:w-[380px]

            pl-12

            pr-12

            py-3.5

            rounded-2xl

            bg-zinc-900/90

            border

            border-zinc-700

            backdrop-blur-xl

            text-white

            placeholder:text-zinc-500

            outline-none

            transition-all

            duration-300

            focus:border-red-500

            focus:ring-4

            focus:ring-red-500/20
          "
          />

          {/* Clear */}

          {query && (

            <button

              type="button"

              onClick={clearSearch}

              className="
              absolute

              right-3

              top-1/2

              -translate-y-1/2

              w-8

              h-8

              rounded-full

              flex

              items-center

              justify-center

              hover:bg-zinc-700

              transition
            "
            >

              <X size={16}/>

            </button>

          )}

        </div>

        {/* Search Button */}

        <button

          className="
          px-6

          py-3.5

          rounded-2xl

          bg-gradient-to-r

          from-red-600

          via-red-500

          to-orange-500

          hover:scale-105

          transition-all

          duration-300

          shadow-xl

          shadow-red-500/30

          flex

          items-center

          gap-2

          font-semibold
        "
        >

          <Sparkles size={18}/>

          Search

        </button>

      </form>

      {/* ================= DROPDOWN ================= */}

      {focused && (

        <div
          className="
          absolute

          mt-4

          w-full

          rounded-3xl

          bg-zinc-900

          border

          border-zinc-800

          shadow-2xl

          p-5

          z-50
        "
        >

          {/* History */}

          {history.length > 0 && (

            <>

              <h3
                className="
                text-zinc-400

                text-sm

                mb-4

                uppercase

                tracking-widest
              "
              >

                Recent Searches

              </h3>

              <div className="space-y-2">

                {history.map((item)=>(

                  <button

                    key={item}

                    onClick={()=>{

                      setQuery(item);

                      search(item);

                    }}

                    className="
                    w-full

                    flex

                    items-center

                    gap-3

                    px-4

                    py-3

                    rounded-xl

                    hover:bg-zinc-800

                    transition
                  "
                  >

                    <Clock
                      size={16}
                      className="text-zinc-500"
                    />

                    {item}

                  </button>

                ))}

              </div>

            </>

          )}

          {/* Genres */}

          <h3
            className="
            mt-6

            text-zinc-400

            text-sm

            uppercase

            tracking-widest
          "
          >

            Quick Genres

          </h3>

          <div
            className="
            flex

            flex-wrap

            gap-3

            mt-4
          "
          >

            {quickGenres.map((genre)=>(

              <button

                key={genre}

                onClick={()=>{

                  setQuery(genre);

                  search(genre);

                }}

                className="
                px-4

                py-2

                rounded-full

                bg-zinc-800

                hover:bg-red-600

                transition
              "
              >

                {genre}

              </button>

            ))}

          </div>

          <p
            className="
            mt-6

            text-xs

            text-zinc-500

            text-center
          "
          >

            💡 Tip: Press <b>Ctrl + K</b> to focus search instantly.

          </p>

        </div>

      )}

    </div>

  );

}

export default SearchBar;