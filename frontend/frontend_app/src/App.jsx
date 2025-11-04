import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./ui_components/AppLayout";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import ProfilePage from "./pages/ProfilePage";
import SignupPage from "./pages/SignupPage";
import WorkPage from "./pages/WorkPage";
import CreatePostPage from "./pages/CreatePostPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./ui_components/ProtectedRoute";
import { useEffect, useState } from "react";
import { getUsername } from "./services/apiBlog";
import { useQuery } from "@tanstack/react-query";
import NotFoundPage from "./pages/NotFoundPage";
import AboutPage from "@/pages/AboutPage";


/**
 * 
 * @returns 
 */
const App = () => {
  
  //==================================================
  // Knowing when a user is authenticated or not (isAuthenticated)
  // Getting the logged-in user username (username)
  const [username, setUsername] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  //==================================================
  // Persisting the isAuthenticated and username state during page reload
  // queryKey shuld be unique
  const { data } = useQuery({
    queryKey: ["username"],
    queryFn: getUsername,
  });

  //==================================================
  useEffect(
    function() 
    {
      // Make updates only if data (username) exists,
      // meaning that only if user is logged in as the username.
      if (data) {
        setUsername(data.username);
        setIsAuthenticated(true);
      }
    },
    [data]
  );

  //==================================================
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout
              isAuthenticated={isAuthenticated}
              username={username}
              setUsername={setUsername}
              setIsAuthenticated={setIsAuthenticated}
            />
          }
        >
          {/* 1) Home page */}
          <Route index element={<HomePage />} />

          {/* 2) NotFound page */}
          <Route path="*" element={<NotFoundPage />} />

          {/* 3) User's profile page */}
          <Route path="profile/:username" element={<ProfilePage authUsername={username} />} />
          
          {/* 4) Specific blog page */}
          <Route path="blogs/:slug" element={<DetailPage username={username} isAuthenticated={isAuthenticated} />} />
          
          {/* 5) Sign up page */}
          <Route path="signup" element={<SignupPage />} />
          
          {/* 6) Create Post page */}
          <Route
            path="create"
            element={
              <ProtectedRoute>
                <CreatePostPage isAuthenticated={isAuthenticated} />
              </ProtectedRoute>
            }
          />

          {/* 7) Login page */}
          <Route
            path="signin"
            element={
              <LoginPage
                setIsAuthenticated={setIsAuthenticated}
                setUsername={setUsername}
              />
            }
          />

          {/* 8) Work page */}
          <Route path="work" element={<WorkPage />} />

          {/* 9. About page */}
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
