import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8080/api/employee";

// ✅ Create axios instance
const api = axios.create({
    baseURL: REST_API_BASE_URL
});

// ✅ Add interceptor (auto attach token)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    console.log("Interceptor firing, token:", token); // 👈 add this
    console.log("Request URL:", config.url);           // 👈 add this
    console.log("Request Method:", config.method);     // 👈 add this
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


export const listEmployees = () => api.get("");
export const createEmployee = (employee) => api.post("", employee);
export const getEmployee = (id) => api.get("" + id);
export const updateEmployee = (id, employee) => api.put("/" + id, employee);
export const deleteEmployee = (id) => api.delete("" + id);