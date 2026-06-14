export default function Pagination({page, pageSize, total, onChange}) {
  const totalPages = Math.max(
    1,
    Math.ceil(total / pageSize)
  );

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;

  const to = Math.min(
    page * pageSize,
    total
  );

  const pages = [];
  const delta = 2;

  const left = Math.max(1,page - delta);
  const right = Math.min(totalPages,page + delta);

  if (left > 1) {
    pages.push(1);
    if (left > 2) { 
      pages.push("…");
    }  
  }

  for (let i = left; i <= right; i++) {
    pages.push(i);
  }

  if (right < totalPages) {
    if (right < totalPages - 1)
      pages.push("…");
    pages.push(totalPages);
  }

  const btn ="h-8 min-w-[2rem] px-2 text-sm rounded-md border flex items-center justify-center";

  return (
    <div className="flex justify-between items-center mt-2">
      <p className="text-xs text-gray-500">
        {total === 0
          ? "No results"
          : `Showing ${from}–${to} of ${total}`}
      </p>

    <div className="flex gap-1">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={btn}
      >
        {"<"}
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={i}>…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={ p === page ? "bg-indigo-600 text-white px-2 rounded": btn }
          >
              {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={btn}
      >
        {">"}
      </button>
    </div>
  </div>
  );
}