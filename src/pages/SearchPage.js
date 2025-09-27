import React, { useEffect } from "react";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import "./SearchPage.css";

const SearchPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div className="search-page">
      <Container className="text-center py-5" data-aos="fade-down">
        <h1 className="search-title">Search iPhone</h1>
        <p className="search-subtitle">Find the information you need quickly and easily.</p>

        <Form className="search-form" data-aos="zoom-in">
          <Row className="justify-content-center">
            <Col md={8}>
              <Form.Control
                type="text"
                placeholder="Search iPhones, features, support..."
                className="search-input"
              />
            </Col>
            <Col md="auto">
              <Button variant="dark" className="search-button">
                Search
              </Button>
            </Col>
          </Row>
        </Form>

        <div className="search-tips mt-5" data-aos="fade-up">
          <h5>Popular searches:</h5>
          <ul className="tips-list">
            <li>iPhone 15 Pro</li>
            <li>iOS 17 Features</li>
            <li>AppleCare+</li>
            <li>Compare Models</li>
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default SearchPage;
