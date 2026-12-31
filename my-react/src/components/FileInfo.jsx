import { useState } from "react";

function FileInfo() {
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;   // 파일이 없으면 여기서 끝
    setFile(selected);       // 고른 파일 기억하기
  };

  function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  const kb = bytes / 1024;
  if (kb < 1024) return kb.toFixed(1) + " KB";
  return (kb / 1024).toFixed(1) + " MB";
  }

  return (
    <div>
      <input type="file" onChange={handleChange} />
        {file && (
            <div>
                <p>이름: {file.name}</p>
                <p>크기: {formatSize(file.size)}</p>
                <p>종류: {file.type}</p>
            </div>
        )}
    </div>
  );
}

export default FileInfo;