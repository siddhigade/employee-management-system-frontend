import axios from "axios";

const CHAT_API_URL = "http://localhost:8080/api/chat";

const api = axios.create({
    baseURL: CHAT_API_URL
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const sendChatMessage = (message) => api.post("", { message });