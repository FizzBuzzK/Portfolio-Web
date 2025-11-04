import { BASE_URL } from "@/api"
import { FormatDate } from "@/services/formatDate"
import { Link } from "react-router-dom"


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const BlogWriter = ({blog}) => {

  //================================================
  return (
    <Link to={`/profile/${blog.author.username}`}>
      <div className="flex items-center gap=4 ">

        {/* 1) User's image, User's name */}
        <span className="flex items-center gap-2">
          <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
            <img src={`${BASE_URL}${blog.author.profile_picture}`}
            className="c rounded-full w-full h-full object-cover"/>
          </div>
    
          <small className="text-[#696A75] text-[14px]">
            {blog.author.first_name} {blog.author.last_name}
          </small>
        </span>
    
        {/* 2) Post Date */}
        <small className="text-[#696A75] text-[14px] ml-3">
          {FormatDate(blog.created_at)}
        </small>
      </div>
    </Link>
  )
}

export default BlogWriter
