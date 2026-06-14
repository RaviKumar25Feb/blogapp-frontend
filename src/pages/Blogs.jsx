import BlogCard from "../components/BlogCard";
import { Link } from "react-router-dom";

function Blogs({ blogs }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {blogs.map((blog) => (
        <Link key={blog._id} to={`/slug/${blog.slug}`}>
          <BlogCard
            title={blog.title}
            shortDescription={blog.shortDescription}
            category={blog.category}
            date={blog.createdAt}
          />
        </Link>
      ))}
    </div>
  );
}

export default Blogs;