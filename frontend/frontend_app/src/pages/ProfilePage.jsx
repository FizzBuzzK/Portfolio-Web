import { getUserInfo } from "@/services/apiBlog";
import BlogContainer from "@/ui_components/BlogContainer";
import Hero from "@/ui_components/Hero";
import Spinner from "@/ui_components/Spinner";
import Modal from "@/ui_components/Modal";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import SignupPage from "./SignupPage";
import { useState } from "react";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const ProfilePage = ({ authUsername }) => {

  //================================================
  // Displaying the Profile Update Modal
  const [showModal, setShowModal] = useState(false);

  //================================================
  // Displaying the Profile Update Modal
  const toggleModal = () => {
    setShowModal(curr => !curr)
  }

  //================================================
  const { username } = useParams();

  //================================================
  const { isPending, data } = useQuery({
    queryKey: ["users", username],
    queryFn: () => getUserInfo(username),
  });

  //================================================
  const blogs = data?.author_posts;

  //================================================
  if (isPending) {
    return <Spinner />;
  }

  //================================================
  return (
    <>
      {/* 1) User's profile introduction section */}
      <Hero userInfo={data} authUsername={authUsername} toggleModal={toggleModal} />

      {/* 2) User's posts text, User's post cards */}
      <BlogContainer blogs={blogs} title={`${username}'s Posts`} />

      {/* 3) Sign up Modal */}
      {showModal && 
      (
        <Modal toggleModal={toggleModal}>
          <SignupPage userInfo={data} updateForm={true} toggleModal={toggleModal} />
        </Modal>
      )}
    </>
  );
};


export default ProfilePage;


