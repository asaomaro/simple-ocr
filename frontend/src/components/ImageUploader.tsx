import { useCallback, useRef, useState, DragEvent, ChangeEvent } from "react";

interface Props {
  onSubmit: (file: File) => void;
  isLoading: boolean;
}

export default function ImageUploader({ onSubmit, isLoading }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleSubmit = () => {
    if (selectedFile) onSubmit(selectedFile);
  };

  return (
    <div className="uploader">
      <div
        className={`drop-zone ${isDragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img src={preview} alt="プレビュー" className="preview-image" />
        ) : (
          <p>画像をドラッグ＆ドロップ、またはクリックして選択</p>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleChange}
          hidden
        />
      </div>
      <button
        onClick={handleSubmit}
        disabled={!selectedFile || isLoading}
        className="submit-button"
      >
        {isLoading ? "抽出中..." : "テキスト抽出"}
      </button>
    </div>
  );
}
