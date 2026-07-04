import { Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { UserDataProvider } from "./context/UserDataContext";
import { useEffect } from "react";

import Navbar from "./components/navbar/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/footer/Footer";

import Home from "./pages/home/Home";
import Feed from "./pages/feed/Feed";
import NewsDetail from "./pages/details/NewsDetail";
import Register from "./pages/login/Register";
import Login from "./pages/login/Login";
import Profile from "./pages/profile/Profile";
import AboutPage from "./pages/about/About";
import Contacts from "./pages/contacts/Contacts";

import "./styles/variables.css";
import "./styles/base.css";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <AuthProvider>
      <UserDataProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </UserDataProvider>
    </AuthProvider>
  );
}
