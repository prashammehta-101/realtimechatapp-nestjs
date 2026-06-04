import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";

import Register from "./pages/Register";

import Login from "./pages/Login";

import Chat from "./pages/Chat";

import useAuthStore from "./store/authstore";

function App() {
  const token = useAuthStore((state) => state.token);

  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}

        <Route path="/" element={token ? <Navigate to="/chat" /> : <Home />} />

        {/* REGISTER */}

        <Route
          path="/register"
          element={token ? <Navigate to="/chat" /> : <Register />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={token ? <Navigate to="/chat" /> : <Login />}
        />

        {/* CHAT */}

        <Route path="/chat" element={token ? <Chat /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
