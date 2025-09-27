import React, { useEffect } from "react";
import { Container, Button, Row, Col, Carousel } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

const iphoneModels = [
  { name: "iPhone 17 Pro", image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAlQMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAAAgUBAwQGBwj/xABBEAACAQMBAwgFCAgHAAAAAAAAAQIDBBEFEiExBgcTNVJzkbE0QVFhgRQVIjNxcpPRIzJEVGOhssFCQ1NikqLC/8QAFwEBAQEBAAAAAAAAAAAAAAAAAAIBA//EABoRAQEBAQEBAQAAAAAAAAAAAAABAhExElH/2gAMAwEAAhEDEQA/APuIAAAAAAaLu4jb09qW9vdFe1gbwU06l5Ve107pJf4YKOF8Whm6xn5VV/6fkZ1nVyCm27v96q+EPyIupdL9pq+EfyNOrsFG691+8VfCP5EflNyv2mp8Yx/I35p1fApqWp1aDXylxnRz9Kolhw979qLhcBZxrIAMAAAAAAAAAAACp1Rt6hbxzuVOTX25RbFTqfWVHun/AFID4BzwcpdSveVVfRqdzVt7Cz2YqlCTipNrO0/bxx8CfNDym1Ky5Qw0mtcVa9jcQm+jnJyVNxjtZWeCwmvA9xzi83dLlFerUrapVoXWyoznTpqakl2o5W/3p+7Bz8hObxaJeSuq0qtWtJbMq1aCglHOcQim+OFlt8FjcB9Kb+jnKwQbZ+fOdXlLqOocrLvTpXla2sbP6FOlTk0pPCeZJcXvxl8Cw5nuUeqUNbno95cVa1pVoupGFWTl0cljg3wTT4fYbInj7dJmmTk5tJpJLKyv1jZJmmpU2ZQjiT2nhYXDdnf7FuL51kYb/SQi1lVG4yXwZf6ZJy062beX0cd7+w89L62j9/8Asz0Gk9WW3dozao6wAQ0AAAAAAAAAAAqdT6yo90/NFsVGqen0vb0T80GXx8B53+VWp3nKmvo1K6q21jaOMXCEnFTk1naljjxS+Bs5pOU2rWPKGOj3letWtLilOSp1ZOXRSitrKfqW5rHA9Xzj8hbfXr6Oo0a87S7wozmqe3Ga9WVlb/evD1nPyF5F2+jXkrqveOvXktl1qmIJQym4xjl8cb23w3Y452J+pY6OcDm6p67qPzlZ1alvXnjpJQpqcZ44ZjlPPvXgZ5DchVolxK4qyq1a00lOvWiotxTzsxjl4WUstvfj1H0B3dv/AK9P/kQd1Q9VaHiXITqcmeO5ZcvbLkrf29pcWde4lVh0k3TaWxDOM7+L3PcerlXpP/Mh4ldqOnaRqVWhW1G0tbmpQeaUqkFJxKs/FzLv2lKdGSe5yz8MM9DpHVlv9zB563Uq1dTaahHhnjL3nodHSWmW+Ox/P1k7VXYADmkAAAAAAAAAAAp9U6xpr1Ki/MuCn1LrOmv4P/oM141qnlbzHyeHsXgbMjJcco1fJ6fsRnoIexE8jJrrGvoKfsHQQ9UUTyMhcQa2V7ix0Z50y3x2f7nA+DLDR+rLf7hmiuwAEJAAAAAAAAAAAKjVN2oUn/Cf9SLcqNV9Opd1LzQTrxryMkcjJeUZZGSLkYya7RLIbIZMZNanksdGWNLtvuZKxPeWuk9WW3donTK6wAQwAAAAAAAAAAAqNW9Opd0/NFuVGrem0u6fmgzXjmyYbMGCsucS3vhvJYezwe0Sofqs2POHgt2jlyMmHnO/iRb3mrbIPMkW+k9WW3dopqb+mi50nqy27tEbTXWACEgAAAAAAAAAAFRq/plPuX5otyn1j0yHcy80Ga8cWQQyMmxEbIVHB54r2E/lP+3+Zz5B0dYlKWW362YyYMGrbKX1iLvSerbbu0UdJ/pEXmk9WW3dojadOsAEJAAAAAAAAAAAKbWPS4dzLzRclNrPpdPuZeaDL4rzGSOQbE5SyYyRyMnSOsZyCOQUvjbQ+tiX2k9WW3dooLf66PxL/Serbbu0c9p06wAQgAAAAAAAAAAAq9bptRp3Ki5Rp5VRJcIv1/DCLQAeU2G0pQxOD3qUXlNGNmfYl4F9U0q0nJyVN05N5bpycc/BbjC0q37VX8Rhkih2J9mXgNifZl4F981W/aq/iMfNVv2qv4jNmuLlUOxPsy8DPRz7L8C9+arftVfxGHpNs+LrfiNG/Vb9qPZnBqEFm4qfRpwXn9iPTW1JULenSjwhFRXwI21pQts9DSjFvjLi39re83mW9Tb0ABjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/9k=" },
  { name: "iPhone Air", image: "data:image/jpeg;base64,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" },
  { name: "iPhone 16", image: "data:image/jpeg;base64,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" },
  { name: "iPhone 16e", image: "data:image/jpeg;base64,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" },
];

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="about-page">

      <div
        className="hero-section d-flex align-items-center justify-content-center text-white text-center"
        data-aos="fade-in"
      >
        <div data-aos="fade-up" data-aos-delay="200">
          <h1>Discover the Future of iPhone</h1>
          <p className="lead">Experience innovation, performance, and beauty like never before.</p>
          <div className="mt-3">
            <Button variant="light" className="me-3">Learn More</Button>
            <Button variant="outline-light">Buy</Button>
          </div>
        </div>
      </div>

      <Container className="my-5" data-aos="fade-up">
        <h2 className="text-center mb-4">Explore iPhone Models</h2>
        <div className="d-flex overflow-auto iphone-scroll pb-3">
          {iphoneModels.map((model, idx) => (
            <div
              className="iphone-thumb-wrapper text-center me-4"
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={100 + idx * 100}
            >
              <div className="thumb-image-container">
                <img src={model.image} alt={model.name} className="thumb-image" />
                <div className="thumb-overlay">
                  <span className="overlay-label">View</span>
                </div>
              </div>
              <p className="mt-2">{model.name}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="my-5" data-aos="zoom-in-up">
        <h2 className="text-center mb-4">Why Choose iPhone?</h2>
        <Carousel fade indicators={true} interval={4000}>
          <Carousel.Item>
            <Row className="align-items-center">
              <Col md={6}>
                <div className="image-wrapper" data-aos="fade-right">
                  <img
                    className="d-block w-100"
                    src="https://images.unsplash.com/photo-1758467700578-7491a5c7eedd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjAxN3xlbnwwfHwwfHx8MA%3D%3D"
                    alt="Pro Camera"
                  />
                </div>
              </Col>
              <Col md={6} data-aos="fade-left">
                <h3>Pro-Level Camera</h3>
                <p>Capture stunning images with advanced camera systems powered by AI.</p>
              </Col>
            </Row>
          </Carousel.Item>
          <Carousel.Item>
            <Row className="align-items-center">
              <Col md={6}>
                <div className="image-wrapper" data-aos="fade-right">
                  <img
                    className="d-block w-100"
                    src="https://images.unsplash.com/photo-1716487637579-08069dd12c93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBwbGUlMjBwaG9uZSUyMDE2fGVufDB8fDB8fHww"
                    alt="Performance"
                  />
                </div>
              </Col>
              <Col md={6} data-aos="fade-left">
                <h3>Unmatched Performance</h3>
                <p>Powered by the fastest chip in a smartphone for blazing speed and efficiency.</p>
              </Col>
            </Row>
          </Carousel.Item>
          <Carousel.Item>
            <Row className="align-items-center">
              <Col md={6}>
                <div className="image-wrapper" data-aos="fade-right">
                  <img
                    className="d-block w-100"
                    src="https://images.unsplash.com/photo-1753413353704-0fdc496ac0f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXBwbGUlMjBwaG9uZSUyMDE2fGVufDB8fDB8fHww"
                    alt="Battery"
                  />
                </div>
              </Col>
              <Col md={6} data-aos="fade-left">
                <h3>All-Day Battery Life</h3>
                <p>Stay powered longer with smart battery optimization and fast charging.</p>
              </Col>
            </Row>
          </Carousel.Item>
        </Carousel>
      </Container>

      <Container className="my-5 text-center" data-aos="fade-up">
        <h2>All iPhone Models</h2>
        <p className="text-muted">
          From iPhone SE to iPhone 17 Pro Max — find the perfect iPhone that fits your lifestyle.
        </p>
      </Container>
    </div>
  );
};

export default About;
