import Badge from "@/ui_components/Badge";
import BlogWriter from "@/ui_components/BlogWriter";
import GalleryCarousel from "@/ui_components/GalleryCarousel";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { deleteBlog, getBlog } from "@/services/apiBlog";
import Spinner from "@/ui_components/Spinner";
import { BASE_URL } from "@/api";
import { HiPencilAlt } from "react-icons/hi";
import { MdDelete } from "react-icons/md";
import Modal from "@/ui_components/Modal";
import CreatePostPage from "./CreatePostPage";
import { useState } from "react";
import { toast } from "react-toastify";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const DetailPage = ({ username, isAuthenticated }) => {

  const { slug } = useParams();
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  //================================================
  function toggleModal() {
    setShowModal((curr) => !curr);
  }

  //================================================
  const { isPending, isError, error, data: blog } = useQuery({
    queryKey: ["blogs", slug],
    queryFn: () => getBlog(slug),
  });

  //================================================
  const blogID = blog?.id;

  //================================================
  const deleteMutation = useMutation({
    mutationFn: (id) => deleteBlog(id),
    onSuccess: () => {
      toast.success("Your post has been deleted successfully!");
      navigate("/");
    },
    onError: (err) => {
      console.log(err);
      toast.error(err.message);
    },
  });

  //================================================
  function handleDeleteBlog() {
    const popUp = window.confirm("Are you sure you want to delete this post?");
    if (!popUp) return;

    deleteMutation.mutate(blogID);
  }

  //================================================
  if (isPending) return <Spinner />;

  //================================================
  return (
    <>
      <div className="padding-dx max-container py-9">
        {/* Tag */}
        <Badge blog={blog} />

        {/* Headline + edit/delete */}
        <div className="flex justify-between items-center gap-4">
          <h2 className="py-6 leading-normal text-2xl md:text-3xl text-[#181A2A] font-semibold">
            {blog.headline}
          </h2>

          {isAuthenticated && username === blog.author.username && (
            <span className="flex justify-between items-center gap-2">
              <HiPencilAlt onClick={toggleModal} className="text-3xl cursor-pointer" />
              <MdDelete onClick={handleDeleteBlog} className="text-3xl cursor-pointer" />
            </span>
          )}
        </div>

        {/* Writer info */}
        <BlogWriter blog={blog} />

        <h2 className="text-lg font-bold text-[#181A2A] mt-20 mb-5">Preview</h2>

        {/* Gallery */}
        {Array.isArray(blog.images) && blog.images.length > 0 && 
        (
          <div className="mb-10">
            <GalleryCarousel images={blog.images} BASE_URL={BASE_URL} />
          </div>
        )}

        {/* Project/Web App Links */}
        {(blog.web_app_link_1 || blog.web_app_link_2 || blog.web_app_link_3) && 
        (
          <div className="my-10">
            <h2 className="text-lg font-bold text-[#181A2A] mt-20 mb-5">Project Links</h2>

            <div className="flex flex-wrap gap-3">
              {blog.web_app_link_1 && 
              (
                <a
                  href={blog.web_app_link_1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white px-4 py-2 rounded-md text-sm font-medium transition"
                >
                  App
                </a>
              )}

              {blog.web_app_link_2 && 
              (
                <a
                  href={blog.web_app_link_2}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white px-4 py-2 rounded-md text-sm font-medium transition"
                >
                  LinkedIn
                </a>
              )}

              {blog.web_app_link_3 && 
              (
                <a
                  href={blog.web_app_link_3}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white px-4 py-2 rounded-md text-sm font-medium transition"
                >
                  GitHub
                </a>
              )}
            </div>

            <p className="text-sm text-[#181A2A] mt-2 mb-10">Explore related resources by clicking the links</p>
          </div>
        )}

        {/* Blog content */}
        <h2 className="text-lg font-bold text-[#181A2A] mt-20 mb-5">Description</h2>
        <div className="mb-20 prose prose-lg max-w-none text-[#3B3C4A] text-wrap">
          {blog.content}
        </div>
      </div>


      {/* Edit Modal */}
      {showModal && 
      (
        <Modal toggleModal={toggleModal}>
          <CreatePostPage blog={blog} />
        </Modal>
      )}
    </>
  );
};

export default DetailPage;


