import { useState } from "react";

function FileListView() {
  const [files, setFiles] = useState([]);

  const handleChange = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length === 0) return;   
    setFiles(selected);                  
  };
  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    const kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(1) + " KB";
    return (kb / 1024).toFixed(1) + " MB";
    }
  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <p>{files.length}개 선택됨</p>
      <ul>
        {files.map((f) => (
            <li key={f.name}>{f.name} ({formatSize(f.size)})</li>
        ))}
      </ul>
    </div>
  );
}

export default FileListView;