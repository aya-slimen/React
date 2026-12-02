import "./App.css"
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Destinations from "./Components/Destinations/Destinations";
import Reservation from "./Components/Reservations/Reservation";
import Login from "./Components/Login/Login";
import Accueil from "./Components/Acceuil/Accueil";
import Apropos from "./Components/Apropos/Apropos";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
    return (
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Accueil />} />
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