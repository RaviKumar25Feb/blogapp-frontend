import axios from "axios";

export default axios.create({
    baseURL: "https://blogapp-backend-n28l.onrender.com/api/blogs"
})