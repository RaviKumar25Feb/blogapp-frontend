function BlogCard({ title, shortDescription, date, category }) {
  return (
    <div className="h-[380px] w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      
      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
        alt={title}
        className="w-full h-44 object-cover"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <span className="inline-block w-fit px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
          {category}
        </span>

        <h3 className="mt-3 text-lg font-bold text-gray-900 line-clamp-2">
          {title}
        </h3>

        <p className="mt-2 text-gray-600 text-sm line-clamp-3 flex-1">
          {shortDescription}
        </p>

        <div className="mt-4 text-xs text-gray-500">
          {new Date(date).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

export default BlogCard;