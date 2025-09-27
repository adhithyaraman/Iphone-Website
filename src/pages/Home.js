import { Container, Row, Col, Card } from "react-bootstrap";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import './Home.css';

const iphoneData = [
  {
    name: "iPhone 17 Pro",
    price: "$1199",
    img: "https://images.unsplash.com/photo-1758348844305-c8351d0d6b45?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "iPhone Air",
    price: "$999",
    img: "https://images.unsplash.com/photo-1557189590-1a173a3efc12?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "iPhone 16",
    price: "$799",
    img: "https://images.unsplash.com/photo-1753413353704-0fdc496ac0f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXBwbGUlMjBwaG9uZSUyMDE2fGVufDB8fDB8fHww",
  },
];

const ipadData = {
  name: "iPad Pro M4",
  img: "https://images.unsplash.com/photo-1690220928782-29e2295bae30?w=600&auto=format&fit=crop&q=60",
};

const airpodsData = {
  name: "AirPods Pro 2",
  img: "https://images.unsplash.com/photo-1644746339778-0d11db89d797?w=600&auto=format&fit=crop&q=60",
};

const iphoneBrands = [
  "iPhone 17 Pro",
  "iPhone 17",
  "iPhone 16",
  "iPhone 16e",
  "iPhone 15",
  "iPhone 14",
  "iPhone SE",
];

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="home-page">

      {/* Hero Section with Background Image */}
      <section className="text-center py-5 hero-section" data-aos="fade-up">
        <div className="hero-overlay">
          <h1 className="display-3 fw-bold text-white">iPhone 17 Pro</h1>
          <p className="lead text-light">Explore the future of smartphones</p>
        </div>
      </section>

      <Container className="py-5">
        <h2 className="text-center mb-4" data-aos="fade-right">
          Explore iPhones
        </h2>
        <Row>
          {iphoneData.map((phone, idx) => (
            <Col md={4} key={idx} data-aos="zoom-in" data-aos-delay={idx * 150}>
              <Card className="mb-4 shadow-sm border-0 iphone-card">
                <div className="card-img-wrapper">
                  <Card.Img
                    variant="top"
                    src={phone.img}
                    className="card-img-top"
                  />
                </div>
                <Card.Body className="text-center">
                  <Card.Title>{phone.name}</Card.Title>
                  <Card.Text>{phone.price}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <section className="py-5 bg-light ipad-section" data-aos="fade-left">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-right">
              <h2>Powerful iPads</h2>
              <p className="lead">Experience unmatched performance and creativity</p>
            </Col>
            <Col md={6} data-aos="zoom-in-left">
              <img
                src={ipadData.img}
                alt={ipadData.name}
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5 airpods-section" data-aos="fade-up">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="zoom-in-right">
              <img
                src={airpodsData.img}
                alt={airpodsData.name}
                className="img-fluid rounded shadow"
              />
            </Col>
            <Col md={6} data-aos="fade-left">
              <h2>AirPods</h2>
              <p className="lead">Wireless. Magical. Unstoppable sound.</p>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="py-5 bg-dark text-white text-center" data-aos="fade-up">
        <h4 className="mb-4">All iPhone Models</h4>
        <ul className="list-inline">
          {iphoneBrands.map((brand, index) => (
            <li
              key={index}
              className="list-inline-item mx-3"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {brand}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-muted small">&copy; {new Date().getFullYear()} Apple Clone</p>
      </footer>
    </div>
  );
};

export default Home;
