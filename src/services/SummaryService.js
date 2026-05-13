import api from "../apis/client";

export const summarizeFile = async (fileId) => {
  const response = await api.post(
    `/api/summarize/${fileId}`
  );

  return response.data;
};