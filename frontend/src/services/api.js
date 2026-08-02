import API from "../api/axios";

const api = API.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export default api;
