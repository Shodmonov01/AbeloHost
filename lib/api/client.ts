import axios from "axios";

const DUMMY_JSON_BASE = "https://dummyjson.com";

export const apiClient = axios.create({
  baseURL: DUMMY_JSON_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});
