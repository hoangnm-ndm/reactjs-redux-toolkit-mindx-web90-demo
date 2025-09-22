import axios from "axios";

const api = axios.create({
	baseURL: "https://mindx-web90-nodejs-demo.onrender.com/api",
	headers: {
		"Content-Type": "application/json",
	},
});

export default api;
