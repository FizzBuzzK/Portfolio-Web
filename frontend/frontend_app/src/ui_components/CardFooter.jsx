import { BASE_URL } from "@/api";
import { FormatDate } from "@/services/formatDate";
import { Link } from "react-router-dom";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const CardFooter = ({ blog }) => {
  

  //================================================
  return (
    <Link to={`/profile/${blog?.author?.username}`}>

      {/* 1) User's image, User's name, Post Date */}
      <div className="flex items-center gap=4 ">
        <span className="flex items-center gap-2">
          <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
            <img
              src={`${BASE_URL}${blog.author.profile_picture}`}
              className="c rounded-full w-full h-full object-cover"
            />
          </div>
    
          <small className="text-[#081E3F] text-[12px] font-semibold">
            @{blog.author.username}
          </small>
        </span>
    
        <small className="text-[#081E3F] text-[12px] font-semibold ml-3">
          {FormatDate(blog.created_at)}
        </small>
      </div>
    </Link>
  );
};

export default CardFooter;
