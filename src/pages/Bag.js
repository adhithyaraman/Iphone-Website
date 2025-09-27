import React, { useEffect } from "react";
import { Container, Row, Col, Button, Card, Form } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Bag.css";

const Bag = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="bag-page">
      <Container className="py-5">
        <h2 className="text-center mb-4" data-aos="fade-down">
          Your iPhone Bag
        </h2>

        <Row className="align-items-center mb-5" data-aos="fade-right">
          <Col md={4}>
            <Card className="product-card">
              <Card.Img
                variant="top"
                src="https://images.unsplash.com/photo-1609692814858-f7cd2f0afa4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGlwaG9uZXxlbnwwfHwwfHx8MA%3D%3D"
                alt="iPhone 15 Pro"
              />
            </Card>
          </Col>

          <Col md={8}>
            <h4>iPhone 15 Pro Max - 256GB - Space Black</h4>
            <p className="text-muted">Includes USB-C to Lightning cable</p>
            <p><strong>Price:</strong> $1,199.00</p>

            <Form.Group as={Row} className="mb-3" controlId="quantitySelect">
              <Form.Label column sm={2}>
                Quantity:
              </Form.Label>
              <Col sm={3}>
                <Form.Control as="select">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                </Form.Control>
              </Col>
            </Form.Group>

            <Button variant="dark" size="lg">
              Checkout Now
            </Button>
          </Col>
        </Row>

        <Row className="order-summary" data-aos="fade-up">
          <Col md={6}>
            <h5>Order Summary</h5>
            <ul className="list-unstyled">
              <li>Subtotal: $1,199.00</li>
              <li>Shipping: Free</li>
              <li>Tax: $96.00</li>
              <li><strong>Total: $1,295.00</strong></li>
            </ul>
            <Button variant="success">Proceed to Payment</Button>
          </Col>
        </Row>

        <Row className="mt-5" data-aos="zoom-in-up">
          <Col>
            <h4>Why Buy iPhone from Apple?</h4>
            <ul>
              <li>✔️ Free delivery and pickup</li>
              <li>✔️ 14-day return policy</li>
              <li>✔️ Trade in your old device</li>
              <li>✔️ AppleCare+ available at checkout</li>
            </ul>
          </Col>
        </Row>

        <footer className="text-center mt-5" data-aos="fade-in">
          <p className="text-muted">
            © 2025 Apple Inc. All rights reserved.
          </p>
        </footer>
      </Container>
    </div>
  );
};

export default Bag;
