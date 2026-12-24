import "./App.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./frontend/components/ProtectedPage";
import HomePage from "./frontend/HomePage";
import Register from "./frontend/components/Register";
import Login from "./frontend/components/Login";
import NavBar from "./frontend/NavBar";
import Footer from "./frontend/Footer";
import About from "./frontend/components/About";
import Dashboard from "./frontend/components/dashboard";
import NotFound from "./frontend/components/NotFound";

function App() {
  useEffect(() => {
    fetch("http://localhost:8080/cookie", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => response.text())
      .then((data) => console.log(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <main className="main-content">
          <NavBar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
