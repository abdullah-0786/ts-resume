import React from 'react';
import { Header, Home, Footer, About, Education, Experience, Contact, Skills, Projects } from '../sections';
import { Row, Col, Container } from 'react-bootstrap';
import ScrollTopArrow from './ScrollTopArrow';
import { NavbarVisibilityProvider, ThemeProvider } from '../contexts';

import '../components/Icons';

function App() {
  return (
    <ThemeProvider>
      <NavbarVisibilityProvider>
        <Header />
        <main>
          <Home />
          <About />
          <Container>
            <Row>
              <Col md={12}>
                <Experience />
              </Col>
              <Col md={12}>
                <Education />
              </Col>
            </Row>
          </Container>
          {/* <Services /> */}
          {/* <Review /> */}
          {/* <Tools /> */}
          <Skills />
          <Projects />
          <Contact />
        </main>
      </NavbarVisibilityProvider>
      <Footer />
      <ScrollTopArrow />
    </ThemeProvider>
  );
}

export default App;
