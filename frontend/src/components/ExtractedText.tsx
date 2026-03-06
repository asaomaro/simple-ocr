interface Props {
  text: string | null;
  isLoading: boolean;
  error: string | null;
}

export default function ExtractedText({ text, isLoading, error }: Props) {
  if (isLoading) {
    return <div className="result-box loading">テキストを抽出中...</div>;
  }

  if (error) {
    return <div className="result-box error">{error}</div>;
  }

  if (!text) {
    return null;
  }

  return (
    <div className="result-box">
      <h2>抽出結果</h2>
      <pre className="extracted-text">{text}</pre>
    </div>
  );
}
