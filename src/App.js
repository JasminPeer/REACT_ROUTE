import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages.js/Home';
import About from './pages.js/About';
import Gallery from './pages.js/Gallery';
import Contact from './pages.js/Contact';
import {Link} from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home/>} ></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path='/gallary' element={<Gallery/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
    
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

export default App;