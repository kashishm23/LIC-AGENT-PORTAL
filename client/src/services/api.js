import axios from "axios";

const API = axios.create({
    baseURL: "https://lic-agent-portal.onrender.com/api"
});

export default API;