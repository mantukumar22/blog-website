import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import PostDetail from "./pages/PostDetail";

const ProtectedRoute = ({ children}) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
}

const App = () => {
  return (
      <>
        {/* app components go here */}
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/create" element={
            <ProtectedRoute >
              <CreatePost />
            </ProtectedRoute>
          } />
          <Route path='/edit/:id' element={
            <ProtectedRoute >
              <EditPost />
            </ProtectedRoute>
          }/>
        </Routes>
        </>
  );
}

export default App;
