import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlog } from "../api/blogApi";
import Spinner from "../components/Spinner";
import { getTrendinBlogs } from "../api/blogApi";
import { Link } from "react-router-dom";

function BlogDetails() {
  const { slug } = useParams();
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(false);
  const [trendingBlogs, setTrendingBlogs] = useState([]);
  const [loader, setLoader] = useState(false);

  const fetchBlog = async () => {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setLoading(true);
      const res = await getBlog(slug);
      setBlog(res.data.data);
    } catch (error) {
      console.log(error.message);
      alert("Somethign went wrong while fetching blog details");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  };

  const fetchTrendingBlogs = async () => {
    try {
      setLoader(true);
      const res = await getTrendinBlogs();
      setTrendingBlogs(res.data.data);
    } catch (error) {
      console.log(error.message);
      alert("Something went wrong while fetching trending blogs");
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    Promise.all([fetchBlog(), fetchTrendingBlogs()]);
  }, [slug]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {loading ? (
        <div className="w-full h-screen flex justify-center items-center">
          <Spinner />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-4 py-10">
          {/* Category */}
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1 rounded-full mb-4">
            {blog.category}
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            {blog.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm mb-8">
            <span>
              {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>

            {blog.trending && (
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full font-medium">
                🔥 Trending
              </span>
            )}
          </div>

          {/* Short Description */}
          <div className="bg-white border-l-4 border-blue-500 p-5 rounded-lg shadow-sm mb-8">
            <p className="text-lg text-gray-700 italic">
              {blog.shortDescription}
            </p>
          </div>

          {/* Featured Image Placeholder */}
          <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-10">
            <img
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Blog Content */}
          <div
            className="prose prose-lg max-w-none bg-white p-6 md:p-8 rounded-2xl shadow-sm"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />

          {/* Keywords */}
          {blog.keywords?.length > 0 && (
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4">Tags</h3>

              <div className="flex flex-wrap gap-3">
                {blog.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm"
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Trending Blogs */}
      {trendingBlogs?.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 pb-16 mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🔥 Trending Blogs
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {trendingBlogs.map((item) => (
              <Link
                to={`/slug/${item.slug}`}
                key={item._id}
                className="bg-white rounded-xl shadow-sm border hover:shadow-md transition overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <img
                  src="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
                  alt={item.title}
                  className="w-full h-40 object-cover"
                />

                {/* Content */}
                <div className="p-4">
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                    Trending
                  </span>

                  <h3 className="text-lg font-semibold text-gray-900 mt-2 line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                    {item.shortDescription}
                  </p>

                  <button
                    onClick={() => navigate(`/blog/${item.slug}`)}
                    className="mt-4 text-blue-600 text-sm font-medium hover:underline"
                  >
                    Read More →
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogDetails;
