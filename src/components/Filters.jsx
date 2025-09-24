import React from "react";

export default function Filters({
  filterText,
  setFilterText,
  yearMin,
  yearMax,
  setYearMin,
  setYearMax,
  setPageIndex,
  pageSize,
  setPageSize,
  processedData,
  pageCount,
}) {
  return (
    <section className="filters">
      <div className="filter-inputs">
        <input value={filterText} onChange={(e) => {
          setFilterText(e.target.value);
          setPageIndex(0);
        }} placeholder="Filter Title/Author/Genre/ISBN" />
        <input value={yearMin} onChange={(e) => {
          setYearMin(e.target.value);
          setPageIndex(0);
        }} placeholder="Year min" />
        <input value={yearMax} onChange={(e) => {
          setYearMax(e.target.value);
          setPageIndex(0);
        }} placeholder="Year max" />
      </div>

      <div className="filter-info">
        <div className="rows-dropdown">
          <label>Rows:</label>
          <select value={pageSize} onChange={(e) => {
            setPageSize(parseInt(e.target.value));
            setPageIndex(0);
          }}>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={250}>250</option>
          </select>
        </div>
        <div>Total Rows: {processedData.length} | Pages: {pageCount}</div>
      </div>
    </section>
  );
}
