import React, { useEffect } from "react";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Contact.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="contact-page">
     
      <div className="contact-hero text-white d-flex align-items-center justify-content-center text-center" data-aos="fade-in">
        <div>
          <h1 className="display-4 fw-bold">We're here to help</h1>
          <p className="lead">Contact Apple Support, Media Relations, or give feedback on our products.</p>
        </div>
      </div>

      <Container className="py-5" data-aos="fade-up">
        <Row className="justify-content-center">
          <Col md={8}>
            <h2 className="text-center mb-4">Contact Apple</h2>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="John Appleseed" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" placeholder="you@example.com" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>How can we help you?</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Your message..." />
              </Form.Group>

              <Button variant="dark" type="submit" className="w-100">
                Submit Inquiry
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>

      <Container className="py-5" data-aos="fade-up">
        <Row>
          <Col md={4}>
            <h5>Apple Support</h5>
            <p>Get help with Apple services and products, billing, repairs, and more.</p>
          </Col>
          <Col md={4}>
            <h5>Press & Media</h5>
            <p>Reach out to our Media Relations team for any press-related inquiries.</p>
          </Col>
          <Col md={4}>
            <h5>Product Feedback</h5>
            <p>We’d love to hear what you think. Share your thoughts on our products.</p>
          </Col>
        </Row>
      </Container>

      <Container fluid className="bg-light py-5" data-aos="fade-up">
        <Container>
          <h3 className="text-center mb-4">Need Immediate Help?</h3>
          <p className="text-center">Call us at 1‑800‑MY‑APPLE or chat online with a specialist.</p>
          <div className="d-flex justify-content-center mt-3">
            <Button variant="outline-dark" className="me-3">Chat with Support</Button>
            <Button variant="dark">Visit Support Page</Button>
          </div>
        </Container>
      </Container>
    </div>
  );
};

export default Contact;
