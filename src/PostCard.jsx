import { useState } from "react";

function PostCard({ title, body }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div
      onClick={() => setClicked(!clicked)}
      className={`${
        clicked ? "bg-blue-100" : "bg-white"
      } p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer`}
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-600 leading-relaxed">
        {body}
      </p>
    </div>
  );
}

export default PostCard;