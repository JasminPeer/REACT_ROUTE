import React from 'react'
import {Link} from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
function Home() {
  return (
    <div style={{backgroundColor:"pink",height:"100vh"}}>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand >Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/gallary">Gallary</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact us</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <h1 className='container'>Hello world</h1>
    </div>
  )
}

export default Home