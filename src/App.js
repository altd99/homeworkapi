import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UsersProvider } from "./context/UsersContext";
import { FavProvider } from "./context/FavContext";
import Nav from "./Nav";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <BrowserRouter>
      <UsersProvider>
        <FavProvider>
          <Nav/>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>

        </FavProvider>
      </UsersProvider>
    </BrowserRouter>
  );
}

export default App;

