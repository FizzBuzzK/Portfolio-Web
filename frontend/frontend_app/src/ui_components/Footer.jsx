import { Link } from "react-router-dom";


/**
 * 
 * @returns 
 */
const Footer = () => {

  //================================================
  return (
    <footer className="bg-[#ebeff0] w-full py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[#081E3F] text-sm">
        
        {/* Copyright */}
        <p className="text-center md:text-left mb-2 md:mb-0">
          © {new Date().getFullYear()} FizzBuzzK Lab. All rights reserved.
        </p>

        {/* Organization Links */}
        <div className="flex items-center gap-4">
          <Link
            to="https://www.linkedin.com/in/euikyun-ko-3b4549179/"
            target="_blank"
            className="hover:underline"
          >
            LinkedIn
          </Link>

          <Link
            to="https://github.com/FizzBuzzK"
            target="_blank"
            className="hover:underline"
          >
            GitHub
          </Link>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
