import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function Pagination({ page, totalPages, setPage }) {

  const maxVisible = 5;

  let startPage = Math.max(1, page - 2);
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);

  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  const pages = [];

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (

    <div className="w-full py-12">

      {/* Page Info */}

      <div className="text-center mb-8">

        <p className="text-zinc-400 text-lg">
          Showing Page
        </p>

        <h2 className="text-4xl font-black text-white">

          {page}

          <span className="text-zinc-500 text-2xl font-medium">
            {" "} / {totalPages}
          </span>

        </h2>

      </div>

      {/* Pagination */}

      <div className="flex justify-center items-center gap-3 flex-wrap">

        {/* Previous */}

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className={`
            flex
            items-center
            gap-2

            px-5
            py-3

            rounded-full

            transition-all

            duration-300

            ${
              page === 1
                ? "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                : "bg-zinc-800 text-white hover:bg-[#E50914]"
            }
          `}
        >

          <ChevronLeft size={18} />

          Previous

        </button>

        {/* First */}

        {startPage > 1 && (

          <>

            <button
              onClick={() => setPage(1)}
              className="
                w-12
                h-12

                rounded-full

                bg-zinc-800

                text-white

                hover:bg-[#E50914]

                transition
              "
            >

              1

            </button>

            {startPage > 2 && (

              <span className="text-zinc-500 px-1">

                ...

              </span>

            )}

          </>

        )}

        {/* Pages */}

        {pages.map((number) => (

          <button
            key={number}
            onClick={() => setPage(number)}
            className={`
              w-12
              h-12

              rounded-full

              font-semibold

              transition-all

              duration-300

              ${
                number === page
                  ? "bg-[#E50914] text-white scale-110 shadow-lg shadow-red-600/30"
                  : "bg-zinc-800 text-white hover:bg-zinc-700"
              }
            `}
          >

            {number}

          </button>

        ))}

        {/* Last */}

        {endPage < totalPages && (

          <>

            <span className="text-zinc-500 px-1">

              ...

            </span>

            <button
              onClick={() => setPage(totalPages)}
              className="
                w-12
                h-12

                rounded-full

                bg-zinc-800

                text-white

                hover:bg-[#E50914]

                transition
              "
            >

              {totalPages}

            </button>

          </>

        )}

        {/* Next */}

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className={`
            flex
            items-center
            gap-2

            px-5
            py-3

            rounded-full

            transition-all

            duration-300

            ${
              page === totalPages
                ? "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                : "bg-zinc-800 text-white hover:bg-[#E50914]"
            }
          `}
        >

          Next

          <ChevronRight size={18} />

        </button>

      </div>

    </div>

  );

}

export default Pagination;