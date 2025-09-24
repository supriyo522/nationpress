import React from "react";
import FileUpload from "./FileUpload";

export default function Toolbar({
  handleFile,
  handleGenerateSample,
  downloadCSV,
  resetAllEdits,
  data,
  originalData,
}) {
  return (
    <header className="toolbar">
      <h1>Book CSV Editor</h1>
      <div className="toolbar-actions">
        <FileUpload handleFile={handleFile} />
        <button className="btn" onClick={handleGenerateSample}>Generate 10k Sample</button>
        <button className="btn" onClick={downloadCSV} disabled={!data.length}>Download CSV</button>
        <button className="btn" onClick={resetAllEdits} disabled={!originalData}>Reset All Edits</button>
      </div>
    </header>
  );
}
