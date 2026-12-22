import axios from "axios";

const api = axios.create({
  baseURL: "https://petadoption-five.vercel.app/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;