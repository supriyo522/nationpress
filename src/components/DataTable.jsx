import React from "react";
import { FixedSizeList as List } from "react-window";

export default function DataTable({
  data,
  processedData,
  pageIndex,
  pageSize,
  modifiedCells,
  setData,
  setModifiedCells,
  COLUMNS,
  loading,
  sortBy,
  sortDir,
  toggleSort,
}) {
  if (!data || data.length === 0) {
    return <div className="table-message">No data loaded.</div>;
  }

  const start = pageIndex * pageSize;
  const pageData = processedData.slice(start, start + pageSize);

  const handleCellChange = (rowIndex, col, value) => {
    setData((prev) => {
      const copy = [...prev];
      copy[rowIndex] = { ...copy[rowIndex], [col]: value };
      return copy;
    });

    setModifiedCells((prev) => {
      const key = `${rowIndex}-${col}`;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  };

  const Row = ({ index, style }) => {
    const row = pageData[index];
    const rowIndex = start + index;

    return (
      <div className="table-row" style={style}>
        {COLUMNS.map((col) => {
          const key = `${rowIndex}-${col}`;
          const modified = modifiedCells.has(key);
          return (
            <div key={col} className={`table-cell ${modified ? "modified" : ""}`}>
              <input
                value={row[col] ?? ""}
                onChange={(e) => handleCellChange(rowIndex, col, e.target.value)}
              />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section className="table-wrapper">
      <div className="table-header">
        {COLUMNS.map((col) => (
          <div key={col} className="table-cell">
            {col}
            <button onClick={() => toggleSort(col)}>
              {sortBy === col ? (sortDir === "asc" ? "▲" : "▼") : "↕"}
            </button>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="table-message">Loading...</div>
      ) : (
        <List
          height={Math.min(600, pageSize * 40)}
          itemCount={pageData.length}
          itemSize={40}
          width="100%"
        >
          {Row}
        </List>
      )}
    </section>
  );
}
