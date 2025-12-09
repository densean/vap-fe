import axios, { type AxiosInstance } from "axios";

export const api: AxiosInstance = axios.create({
	headers: {
		"Content-Type": "application/json",
	},
	baseURL: import.meta.env.VITE_API_BASE_URL,
});
