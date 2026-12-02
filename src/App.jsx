import "./App.css"
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Destinations from "./components/Destinations/Destinations";
import Reservation from "./components/Reservation/Reservation";
import Login from "./components/Login/Login";
import Acceuil from "./components/Acceuil/Acceuil";
import Apropos from "./components/Apropos/Apropos";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
    return (
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Acceuil />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/apropos" element={<Apropos />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    );
}

export default App;
