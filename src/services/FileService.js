import api from "../apis/client";

export const uploadFile = async(file) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
        "/api/files/upload",
        formData, {
            headers : {
                "Content-Type" : "multiform/form-data",
            }
        }
    );

    return response.data;
}

export const getFiles = async () => {
    const response = await api.get("/api/files");
    return response.data
}

export const getFileById = async (id) => {
  const response = await api.get(`/api/files/${id}`);
  return response.data;
};