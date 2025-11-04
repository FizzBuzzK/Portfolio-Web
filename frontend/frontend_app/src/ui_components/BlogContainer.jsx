import BlogCard from "./BlogCard"
import Spinner from "./Spinner"


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const BlogContainer = ({isPending, blogs=[], title="Latest Posts"}) => {

  if (isPending) {
    return <Spinner />
  }

  //================================================
  return (
    <section className="padding-x py-6  max-container">
      {/* 1) User's posts text */}
      <h2 className="font-semibold text-xl mb-6 text-center text-[#081E3F]">
        {title}
      </h2>

      {/* 2) User's post cards */}
      <div className="flex items-center gap-6 justify-center flex-wrap">
        {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
      </div>
    </section>
  )
}

export default BlogContainer
