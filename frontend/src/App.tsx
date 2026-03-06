import { useState } from "react";
import "./App.css";
import ImageUploader from "./components/ImageUploader";
import ExtractedText from "./components/ExtractedText";
import { extractTextFromImage } from "./services/api";

function App() {
  const [extractedText, setExtractedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setExtractedText(null);

    try {
      const result = await extractTextFromImage(file);
      setExtractedText(result.extracted_text);
    } catch (err: unknown) {
      if (err instanceof Error && "response" in err) {
        const axiosErr = err as { response?: { data?: { detail?: string } } };
        setError(axiosErr.response?.data?.detail ?? "テキスト抽出に失敗しました。");
      } else {
        setError("テキスト抽出に失敗しました。");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>画像テキスト抽出</h1>
      <ImageUploader onSubmit={handleSubmit} isLoading={isLoading} />
      <ExtractedText text={extractedText} isLoading={isLoading} error={error} />
    </div>
  );
}

export default App;
