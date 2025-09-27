// NavigationBar.jsx
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaSearch, FaShoppingBag } from "react-icons/fa";
import './NavigationBar.css';

const NavigationBar = () => {
  return (
    <Navbar
      bg="white"
      variant="light"
      expand="lg"
      className="border-bottom py-2 apple-navbar animated-navbar"
      sticky="top"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="px-2 logo-link">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="apple-logo"
          >
            <path d="M11.194 1.317c0 1.14-.666 2.012-1.511 2.563-.446.288-.94.516-1.44.516a2.03 2.03 0 0 1-.02-.24c0-1.058.61-1.908 1.5-2.453.4-.247.878-.437 1.36-.437.032.017.07.03.111.05zM8.21 4.885c.654 0 1.236.24 1.698.517.12.07.23.14.335.21.497.31.97.783 1.296 1.35.316.543.52 1.24.52 2.06 0 1.286-.472 2.536-1.18 3.526-.612.882-1.373 1.543-2.182 1.543-.574 0-.81-.184-1.502-.184s-.964.184-1.505.184c-.762 0-1.46-.766-2.07-1.64C3.206 11.6 3 10.18 3 9.035c0-1.342.574-2.21 1.27-2.72.645-.465 1.398-.652 2.065-.652.55 0 .935.19 1.374.383.44.195.833.383 1.501.383z"/>
          </svg>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="apple-navbar" className="custom-toggle" />

        <Navbar.Collapse id="apple-navbar">
          <Nav className="mx-auto gap-4 text-center nav-links">
            {[
              "About", "Contact", "Store", "Mac", "iPad",
              "iPhone", "Watch", "AirPods", "TV & Home",
              "Entertainment", "Accessories", "Support"
            ].map((item) => (
              <Nav.Link
                key={item}
                as={Link}
                to={`/${item.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-')}`}
                className="nav-item-link"
              >
                {item}
              </Nav.Link>
            ))}
          </Nav>

          <Nav className="ms-lg-auto mt-2 mt-lg-0 d-flex gap-3 justify-content-center icon-links">
            <Nav.Link as={Link} to="/searchpage" className="icon-hover">
              <FaSearch size={16} />
            </Nav.Link>
            <Nav.Link as={Link} to="/bag" className="icon-hover">
              <FaShoppingBag size={16} />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
