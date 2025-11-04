import Badge from "./Badge";
import CardFooter from "./CardFooter";
import { Link } from "react-router-dom";
import { BASE_URL } from "@/api";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const BlogCard = ({blog}) => {


  //================================================
  return (
    <div className="px-2 py-2 rounded-md w-[350px] h-auto flex flex-col gap-4 border shadow-lg">
      {/* 1) Image Link */}
      <Link to={`/blogs/${blog.slug}`}>
        <div className="w-full h-[200px] border rounded-md overflow-hidden">
          <img
            src={`${BASE_URL}${blog.featured_image}`}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </Link>

      {/* 2) Tag */}
      <Badge blog={blog} />

      {/* 3) headline Link */}
      <Link to={`/blogs/${blog.slug}`}>
        <h3 className="font-semibold  leading-normal text-[#081E3F] mb-0">
          {blog.headline}
        </h3>
      </Link>

      {/* 4) Card Footer (profile image, name, date) */}
      <CardFooter blog={blog} />
    </div>
  );
};

export default BlogCard;
