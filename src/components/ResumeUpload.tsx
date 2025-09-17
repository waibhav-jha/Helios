// components/ResumeUpload.tsx
import { useState } from "react";

export default function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log("Extracted text:", data.text);
  };

  return (
    <div className="p-4 border rounded-lg">
      <input type="file" accept=".pdf,.docx" onChange={handleFileChange} />
      <button 
        onClick={handleUpload} 
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Upload Resume
      </button>
    </div>
  );
}
