import axios, { type AxiosInstance } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export const apiClient: AxiosInstance = axios.create({
	baseURL: BASE_URL,
	timeout: 10000, // 10 seconds timeout
	headers: {
		"Content-Type": "application/json",
		Accept: "application/json",
	},
});
