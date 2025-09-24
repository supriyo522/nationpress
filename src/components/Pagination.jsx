import React from "react";

export default function Pagination({ pageIndex, setPageIndex, pageCount }) {
  return (
    <div className="pagination">
      <button onClick={() => setPageIndex((p) => Math.max(0, p - 1))} disabled={pageIndex === 0}>
        Prev
      </button>
      <span>Page {pageIndex + 1} / {pageCount}</span>
      <button onClick={() => setPageIndex((p) => Math.min(pageCount - 1, p + 1))} disabled={pageIndex >= pageCount - 1}>
        Next
      </button>
    </div>
  );
}
