import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SearchPage from './pages/SearchPage';
import Bag from './pages/Bag'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';


function App() {
  AOS.init({ duration: 1000 });
  return (
    <div className="App">
    <Router>
<NavigationBar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/SearchPage" element={<SearchPage />} />
<Route path="/bag" element={<Bag />} />

</Routes>
</Router>
    </div>
  );
}

export default App;
