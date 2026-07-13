import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Menu,
  X,
  Clapperboard,
  Sparkles,
  ChevronDown,
  Bot,
  Home,
  Film,
} from "lucide-react";

import SearchBar from "./SearchBar";

function Navbar({ onSearch, onCategory }) {

  const [menuOpen, setMenuOpen] = useState(false);

  const [genreOpen, setGenreOpen] = useState(false);

  function changeCategory(category) {

    onCategory(category);

    setMenuOpen(false);

    setGenreOpen(false);

  }

  const navItems = [

    {
      title: "Home",
      value: "home",
      icon: <Home size={18}/>
    },

    {
      title: "Top Rated",
      value: "top-rated",
      icon: <Sparkles size={18}/>
    },

    {
      title: "Movie AI",
      value: "ai",
      icon: <Bot size={18}/>
    }

  ];

  const genres = [

    "Action",

    "Adventure",

    "Animation",

    "Comedy",

    "Crime",

    "Drama",

    "Fantasy",

    "History",

    "Horror",

    "Mystery",

    "Romance",

    "Sci-Fi",

    "Thriller"

  ];

  return (

<nav
className="
sticky
top-0
z-50

bg-black/70

backdrop-blur-3xl

border-b

border-zinc-800

shadow-2xl
"
>

<div
className="
max-w-[1700px]

mx-auto

h-24

px-8

xl:px-14

flex

items-center

justify-between
"
>

{/* ================= LOGO ================= */}

<Link

to="/"

onClick={()=>changeCategory("home")}

className="
flex

items-center

gap-4

group
"

>

<div
className="
relative

w-16

h-16

rounded-3xl

bg-gradient-to-br

from-red-600

via-red-500

to-orange-500

flex

items-center

justify-center

shadow-xl

shadow-red-500/40

group-hover:rotate-6

transition
"
>

<Clapperboard

size={34}

className="text-white"

/>

<div
className="
absolute

inset-0

rounded-3xl

bg-red-500/30

blur-xl

-z-10
"
/>

</div>

<div>

<h1
className="
text-4xl

font-black

tracking-tight

bg-gradient-to-r

from-white

to-red-400

bg-clip-text

text-transparent
"
>

MovieAI

</h1>

<p
className="
uppercase

tracking-[5px]

text-[11px]

text-zinc-500
"
>

Powered By AI

</p>

</div>

</Link>

{/* ================= DESKTOP MENU ================= */}

<div
className="
hidden

xl:flex

items-center

gap-10
"
>

{navItems.map((item)=>(

<button

key={item.title}

onClick={()=>changeCategory(item.value)}

className="
flex

items-center

gap-2

text-zinc-300

hover:text-white

font-semibold

transition
"
>

{item.icon}

{item.title}

</button>

))}

{/* ================= GENRES ================= */}

<div className="relative">

<button

onClick={()=>setGenreOpen(!genreOpen)}

className="
flex

items-center

gap-2

text-zinc-300

hover:text-white

font-semibold

transition
"
>

<Film size={18}/>

Genres

<ChevronDown
size={18}
className={`transition ${
genreOpen ? "rotate-180" : ""
}`}
/>

</button>

{genreOpen && (

<div
className="
absolute

top-14

left-0

w-72

rounded-3xl

bg-zinc-900

border

border-zinc-800

shadow-2xl

p-4

grid

grid-cols-2

gap-2
"
>

{genres.map((genre)=>(

<button

key={genre}

onClick={()=>changeCategory(genre)}

className="
rounded-xl

px-4

py-3

text-left

hover:bg-red-600

transition
"
>

{genre}

</button>

))}

</div>

)}

</div>

</div>

{/* ================= RIGHT ================= */}

<div
className="
hidden

xl:flex

items-center

gap-5
"
>

<SearchBar onSearch={onSearch}/>

<button
className="
group

relative

overflow-hidden

rounded-full

bg-gradient-to-r

from-red-600

to-orange-500

px-7

py-3

font-bold

flex

items-center

gap-3

shadow-xl

shadow-red-500/30
"
>

<div
className="
absolute

inset-0

translate-x-[-100%]

group-hover:translate-x-[100%]

transition-all

duration-700

bg-white/20

skew-x-12
"
/>

<Bot size={20}/>

Ask Movie AI

</button>

</div>

{/* ================= MOBILE ================= */}

<button

onClick={()=>setMenuOpen(!menuOpen)}

className="
xl:hidden

text-white
"
>

{menuOpen ?

<X size={34}/>

:

<Menu size={34}/>

}

</button>

</div>
      {/* ================= MOBILE MENU ================= */}

      {menuOpen && (

        <div
          className="
          xl:hidden

          border-t

          border-zinc-800

          bg-black/95

          backdrop-blur-3xl

          animate-in

          slide-in-from-top

          duration-300
          "
        >

          <div
            className="
            p-6

            flex

            flex-col

            gap-6
            "
          >

            {/* Search */}

            <SearchBar onSearch={onSearch} />

            {/* Navigation */}

            <div
              className="
              space-y-2
              "
            >

              {navItems.map((item)=>(

                <button

                  key={item.title}

                  onClick={()=>changeCategory(item.value)}

                  className="
                  w-full

                  flex

                  items-center

                  gap-4

                  rounded-2xl

                  px-5

                  py-4

                  text-left

                  text-white

                  hover:bg-zinc-900

                  transition
                  "
                >

                  {item.icon}

                  {item.title}

                </button>

              ))}

            </div>

            {/* Genres */}

            <div>

              <h3
                className="
                text-lg

                font-bold

                mb-4
                "
              >

                Browse Genres

              </h3>

              <div
                className="
                grid

                grid-cols-2

                gap-3
                "
              >

                {genres.map((genre)=>(

                  <button

                    key={genre}

                    onClick={()=>changeCategory(genre)}

                    className="
                    rounded-xl

                    bg-zinc-900

                    border

                    border-zinc-800

                    px-4

                    py-3

                    text-sm

                    hover:bg-red-600

                    transition
                    "
                  >

                    {genre}

                  </button>

                ))}

              </div>

            </div>

            {/* AI Button */}

            <button
              className="
              mt-4

              w-full

              rounded-2xl

              bg-gradient-to-r

              from-red-600

              via-red-500

              to-orange-500

              py-4

              flex

              justify-center

              items-center

              gap-3

              font-bold

              shadow-xl

              shadow-red-500/30

              hover:scale-[1.02]

              transition-all
              "
            >

              <Bot size={22}/>

              Open Movie AI

            </button>

            {/* Footer */}

            <div
              className="
              border-t

              border-zinc-800

              pt-6

              text-center

              text-sm

              text-zinc-500
              "
            >

              MovieAI v2.0

              <br/>

              Powered by React • Express • AI

            </div>

          </div>

        </div>

      )}

    </nav>

  );

}

export default Navbar;