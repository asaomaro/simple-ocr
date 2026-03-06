import axios from "axios";

interface ExtractTextResponse {
  extracted_text: string;
  filename: string;
}

export async function extractTextFromImage(
  file: File
): Promise<ExtractTextResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post<ExtractTextResponse>(
    "/api/extract-text",
    formData,
    { timeout: 60000 }
  );

  return response.data;
}
