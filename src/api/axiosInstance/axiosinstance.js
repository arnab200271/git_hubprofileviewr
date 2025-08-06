import axios from "axios";
import baseUrl from "../api_url";


const token = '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';

const axiosInstance = axios.create({
    baseURL:baseUrl,
    headers: {
        Authorization: `token ${token}`,
    }
});

export default axiosInstance;