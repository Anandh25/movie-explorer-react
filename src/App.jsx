import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import MovieDetails from "./pages/MovieDetails";
import "../src/styles/App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/movie/:id" element={<MovieDetails />}></Route>
      </Routes>
    </>
  );
}

export default App;
