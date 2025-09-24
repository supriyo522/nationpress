import { useState } from "react";
import Papa from "papaparse";

export default function useCSV() {
  const [originalData, setOriginalData] = useState(null);
  const [data, setDataInternal] = useState([]);
  const [modifiedCells, setModifiedCells] = useState(new Set());
  const [loading, setLoading] = useState(false);


  const loadData = (rows) => {
    setOriginalData(rows.map((r) => ({ ...r }))); 
    setDataInternal(rows.map((r) => ({ ...r })));
    setModifiedCells(new Set());
  };


  const setData = (updater) => {
    setDataInternal((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      return next;
    });
  };

  const handleFile = (file) => {
    if (!file) return;
    setLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsed = results.data.map((row) => ({
          Title: row.Title || "",
          Author: row.Author || "",
          Genre: row.Genre || "",
          PublishedYear: row.PublishedYear || "",
          ISBN: row.ISBN || "",
        }));
        loadData(parsed);
        setLoading(false);
      },
      error: () => setLoading(false),
    });
  };

  const resetAllEdits = () => {
    if (!originalData) return;
    setDataInternal(originalData.map((r) => ({ ...r })));
    setModifiedCells(new Set());
  };

  const downloadCSV = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "books_edited.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return {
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
  };
}
