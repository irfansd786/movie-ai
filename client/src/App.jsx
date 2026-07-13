import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import ChatBot from "./components/ChatBot";

function App() {

  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("home");

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategory = (type) => {
    setCategory(type);
    setSearchQuery("");
  };

  return (

    <div className="min-h-screen bg-zinc-950">

      <Navbar
        onSearch={handleSearch}
        onCategory={handleCategory}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              searchQuery={searchQuery}
              category={category}
            />
          }
        />

        <Route
          path="/movie/:id"
          element={<MovieDetails />}
        />

      </Routes>

      {/* Floating AI Chatbot */}

      <ChatBot />

    </div>

  );

}

export default App;