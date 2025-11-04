import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import NavBar from "./NavBar";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const AppLayout = ({ isAuthenticated, username, setIsAuthenticated, setUsername }) => {
  
  //================================================
  return (
    <>
      <main className="w-full bg-[#ffffff]">
        <NavBar
          isAuthenticated={isAuthenticated}
          username={username}
          setIsAuthenticated={setIsAuthenticated}
          setUsername={setUsername}
        />

        <ToastContainer />

        <Outlet />

        <Footer />
      </main>
    </>
  );
};

export default AppLayout;
