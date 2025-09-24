import React, { useRef } from "react";

export default function FileUpload({ handleFile }) {
  const fileInputRef = useRef(null);

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={(e) => handleFile(e.target.files[0])}
        className="hidden"
      />
      <button className="btn" onClick={() => fileInputRef.current?.click()}>
        Upload CSV
      </button>
    </div>
  );
}
