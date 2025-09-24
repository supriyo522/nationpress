import React, { useState, useMemo } from "react";
import Toolbar from "./components/Toolbar";
import Filters from "./components/Filters";
import DataTable from "./components/DataTable";
import Pagination from "./components/Pagination";
import useCSV from "./hooks/useCSV";
import generateBooks from "./utils/generateBooks";
import { COLUMNS } from "./utils/constants";

export default function App() {
  const {
    originalData,
    data,
    modifiedCells,
    setData,
    loadData,
    resetAllEdits,
    handleFile,
    downloadCSV,
    loading,
    setModifiedCells,
  } = useCSV();

  const [filterText, setFilterText] = useState("");
  const [yearMin, setYearMin] = useState("");
  const [yearMax, setYearMax] = useState("");
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState(null);
  const [pageSize, setPageSize] = useState(100);
  const [pageIndex, setPageIndex] = useState(0);

  const handleGenerateSample = () => {
    const rows = generateBooks(10000);
    loadData(rows); // ✅ use loadData instead of setData(rows, true)
  };

  const processedData = useMemo(() => {
    if (!data) return [];
    let arr = data;

    const text = filterText.trim().toLowerCase();
    if (text) {
      arr = arr.filter(
        (row) =>
          row.Title.toLowerCase().includes(text) ||
          row.Author.toLowerCase().includes(text) ||
          row.Genre.toLowerCase().includes(text) ||
          row.ISBN.toLowerCase().includes(text)
      );
    }

    const min = parseInt(yearMin) || -Infinity;
    const max = parseInt(yearMax) || Infinity;
    if (yearMin || yearMax) {
      arr = arr.filter((r) => {
        const y = parseInt(r.PublishedYear) || -Infinity;
        return y >= min && y <= max;
      });
    }

    if (sortBy) {
      const dir = sortDir === "asc" ? 1 : -1;
      arr = [...arr].sort((a, b) => {
        const A = a[sortBy] ?? "";
        const B = b[sortBy] ?? "";
        if (sortBy === "PublishedYear") {
          return (parseInt(A) - parseInt(B)) * dir;
        }
        return A.localeCompare(B) * dir;
      });
    }

    return arr;
  }, [data, filterText, yearMin, yearMax, sortBy, sortDir]);

  const pageCount = Math.max(1, Math.ceil(processedData.length / pageSize));

  const toggleSort = (col) => {
    if (sortBy !== col) {
      setSortBy(col);
      setSortDir("asc");
    } else {
      if (sortDir === "asc") setSortDir("desc");
      else if (sortDir === "desc") {
        setSortBy(null);
        setSortDir(null);
      } else setSortDir("asc");
    }
  };

  return (
    <div className="app-container">
      <div className="inner-container">
        <Toolbar
          handleFile={handleFile}
          handleGenerateSample={handleGenerateSample}
          downloadCSV={downloadCSV}
          resetAllEdits={resetAllEdits}
          data={data}
          originalData={originalData}
        />
        <Filters
          filterText={filterText}
          setFilterText={setFilterText}
          yearMin={yearMin}
          yearMax={yearMax}
          setYearMin={setYearMin}
          setYearMax={setYearMax}
          setPageIndex={setPageIndex}
          pageSize={pageSize}
          setPageSize={setPageSize}
          processedData={processedData}
          pageCount={pageCount}
        />
        <DataTable
          data={data}
          processedData={processedData}
          pageIndex={pageIndex}
          pageSize={pageSize}
          modifiedCells={modifiedCells}
          setData={setData}
          setModifiedCells={setModifiedCells} // ✅ pass setter for tracking edits
          COLUMNS={COLUMNS}
          loading={loading}
          sortBy={sortBy}
          sortDir={sortDir}
          toggleSort={toggleSort}
        />
        <Pagination
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          pageCount={pageCount}
        />
      </div>
    </div>
  );
}
