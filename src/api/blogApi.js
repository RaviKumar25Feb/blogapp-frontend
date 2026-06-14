import axiosInstance from "../services/axiosInstance";

export const getAllBlogs = () => axiosInstance.get("/");

export const getAllBlogsCategory = () => axiosInstance.get("/category");

export const getBlog = (slug) => axiosInstance.get(`slug/${slug}`);

export const createBlog = (data) => axiosInstance.post("/", data);

export const updateBlog = (id, data) => axiosInstance.put(`/${id}`, data);

export const deleteBlog = (id) => axiosInstance.delete(`/${id}`);

export const getBlogsByCategory = (category) => axiosInstance.get(`/category/${category}`);

export const getTrendinBlogs = () => axiosInstance.get("/trending");

export const searchBlogs = (search) => axiosInstance.get(`/search?search=${search}`);
