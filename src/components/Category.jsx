import React, { useEffect, useState } from "react";
import { getAllBlogsCategory } from "../api/blogApi";

function Category({ activeCategory, onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await getAllBlogsCategory();
      setCategories(res.data.categories || []);
    } catch (error) {
      console.log("Category fetch error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleClick = (cat) => {
    onSelectCategory(cat);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {/* ALL */}
      <button
        onClick={() => handleClick("All")}
        className={`px-3 py-1 rounded-full border text-sm transition ${
          activeCategory === "All"
            ? "bg-black text-white"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        All
      </button>

      {/* Loading skeleton */}
      {loading && (
        <div className="text-sm text-gray-400">Loading categories...</div>
      )}

      {/* Categories */}
      {!loading &&
        categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(cat)}
            className={`px-3 py-1 rounded-full border text-sm transition ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
    </div>
  );
}

export default Category;