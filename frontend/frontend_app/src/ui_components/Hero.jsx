import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";
import { HiPencilAlt } from "react-icons/hi";
import { BASE_URL } from "@/api";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const Hero = ({ userInfo, authUsername, toggleModal }) => {

  //================================================
  return (
    <div className="padding-x py-9 max-container flex flex-col items-center justify-center gap-4 bg-[#F6F6F7] dark:bg-[#242535] rounded-md">
      <div className="flex gap-4">

        {/* 1) User Profile Image */}
        <div className="w-[70px] h-[70px] rounded-full overflow-hidden">
          <img
            src={`${BASE_URL}${userInfo?.profile_picture}`}
            className="w-[70px] h-[70px] rounded-full object-cover"
          />
        </div>

        {/* 2) User's name */}
        <span>
          <p className="text-[18px] text-[#181A2A]">
            {userInfo?.first_name} {userInfo?.last_name}
          </p>
        </span>

        {/* 3) Conditional Edit icon */}
        {userInfo?.username === authUsername && 
        (
          <span>
            <HiPencilAlt
              className="text-2xl cursor-pointer"
              onClick={toggleModal}
            />
          </span>
        )}
      </div>

      {/* 4) User's profile text */}
      <p className="text-[#3B3C4A] text-[16px] max-md:leading-[2rem] lg:leading-normal lg:mx-[200px] text-center">
        {userInfo?.bio}
      </p>

      {/* 5) User's social media links */}
      <div className="flex gap-4 justify-center items-center text-white text-xl">
        <div className="w-[40px] h-[40px] rounded-lg bg-[#081E3F] flex justify-center items-center">
          <FaInstagram />
        </div>

        <div className="w-[40px] h-[40px] rounded-lg bg-[#081E3F] flex justify-center items-center">
          <FaFacebookF />
        </div>

        <div className="w-[40px] h-[40px] rounded-lg bg-[#081E3F] flex justify-center items-center">
          <BsTwitterX />
        </div>
        
        <div className="w-[40px] h-[40px] rounded-lg bg-[#081E3F] flex justify-center items-center">
          <FaYoutube />
        </div>
      </div>
    </div>
  );
};

export default Hero;
