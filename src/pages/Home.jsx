import React, { useState, useEffect } from "react";
import Blogs from "./Blogs";
import TrendingBlogs from "./TrendingBlogs";
import Spinner from "../components/Spinner";
import {
  getTrendinBlogs,
  getAllBlogs,
  getBlogsByCategory,
  searchBlogs,
} from "../api/blogApi";
import Category from "../components/Category";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [trendingBlogs, setTrendingBlogs] = useState([]);

  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [loadingTrending, setLoadingTrending] = useState(false);

  const [activeCategory, setActiveCategory] = useState("All");

  const [searchTerm, setSearchTerm] = useState("");

  // ---------------- BLOGS ----------------
  const fetchBlogs = async (category = "All") => {
    try {
      setLoadingBlogs(true);

      let res;
      if (category === "All") {
        res = await getAllBlogs();
      } else {
        res = await getBlogsByCategory(category);
      }

      setBlogs(res.data.data);
    } catch (error) {
      console.log("Blogs error:", error.message);
    } finally {
      setLoadingBlogs(false);
    }
  };

  // ---------------- TRENDING ----------------
  const fetchTrending = async () => {
    try {
      setLoadingTrending(true);
      const res = await getTrendinBlogs();
      setTrendingBlogs(res.data.data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoadingTrending(false);
    }
  };

  // -----------------Search Blogs----------------
  const fetchSearchBlog = async (searchTerm) => {
    try {
      setLoadingBlogs(true);
      const response = await searchBlogs(searchTerm);
      setBlogs(response.data.data);
    } catch (error) {
      console.log(error.message);
      alert("Error while fetching the search blogs");
    } finally {
      setTimeout(() => {
        setLoadingBlogs(false);
      }, 500);
    }
  };

  // initial load
  useEffect(() => {
    fetchBlogs("All");
    fetchTrending();
    const timer = setTimeout(() => {
      if (searchTerm.trim()) {
        fetchSearchBlog(searchTerm);
      } else {
        fetchTrending();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // category change handler
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    fetchBlogs(cat);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 lg:px-10 py-6">
      {/* LEFT SIDE */}
      <div className="w-full lg:w-3/4">
        <div className="text-3xl font-bold text-center py-5">
          {activeCategory === "All"
            ? "Latest Blogs"
            : `${activeCategory} Blogs`}
        </div>

        {loadingBlogs ? (
          <Spinner />
        ) : blogs.length == 0 ? (
          <div className="text-center text-sm text-gray-700 font-bold">
            No Data Found
          </div>
        ) : (
          <Blogs blogs={blogs} />
        )}

        <div className="text-3xl font-bold text-center py-5 mt-10">
          Trending Blogs
        </div>

        {loadingTrending ? (
          <Spinner />
        ) : (
          <TrendingBlogs trendingBlogs={trendingBlogs} />
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/4 mt-20">
        <div className="lg:sticky lg:top-20 bg-white border rounded-2xl shadow-sm p-4">
          {/* Search */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Blogs
            </label>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search blogs..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Categories */}
          <h2 className="text-xl font-semibold mb-3">Filter Categories</h2>

          <Category
            activeCategory={activeCategory}
            onSelectCategory={handleCategoryChange}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
