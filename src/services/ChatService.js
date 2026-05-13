import api from "../apis/client";

export const askQuestion = async (payload) => {
    const response = await api.post(
        "/api/chat",
        payload
    );

    return response.data;
}