// client/src/components/AppNavbar.jsx
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AppNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [scrolled, setScrolled] = useState(false);

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Navbar 
      bg="dark" 
      variant="dark" 
      expand="lg" 
      fixed="top"
      className={`transition-all ${scrolled ? "py-1 shadow-lg" : "py-2"}`}
      style={{
        background: scrolled 
          ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" 
          : "linear-gradient(135deg, #0f0f1a 0%, #121c33 100%)",
        transition: "all 0.3s ease"
      }}
    >
      <Container>
        <Navbar.Brand 
          as={Link} 
          to={token ? "/home" : "/"} 
          className="d-flex align-items-center fw-bold"
          style={{ fontSize: "1.5rem" }}
        >
          <img
            src="https://img.icons8.com/?size=96&id=9aMeA2UajfPT&format=png"
            alt="SecureLogin Logo"
            width="40"
            height="40"
            className="d-inline-block align-top me-2"
          />
          SecureLogin
          {token && (
            <Badge bg="success" className="ms-2 fs-6" pill>
              Protected
            </Badge>
          )}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {!token ? (
              <>
                <Nav.Link 
                  as={Link} 
                  to="/login" 
                  className={`mx-2 px-3 py-2 rounded ${location.pathname === "/login" ? "active" : ""}`}
                  style={{
                    background: location.pathname === "/login" ? "rgba(255,255,255,0.15)" : "transparent",
                    transition: "all 0.2s ease"
                  }}
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login
                </Nav.Link>
                <Nav.Link 
                  as={Link} 
                  to="/register"
                  className={`mx-2 px-3 py-2 rounded ${location.pathname === "/register" ? "active" : ""}`}
                  style={{
                    background: location.pathname === "/register" ? "rgba(255,255,255,0.15)" : "transparent",
                    transition: "all 0.2s ease"
                  }}
                >
                  <i className="bi bi-person-plus me-2"></i>
                  Register
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link 
                  as={Link} 
                  to="/home"
                  className={`mx-2 px-3 py-2 rounded ${location.pathname === "/home" ? "active" : ""}`}
                  style={{
                    background: location.pathname === "/home" ? "rgba(255,255,255,0.15)" : "transparent",
                    transition: "all 0.2s ease"
                  }}
                >
                  <i className="bi bi-house me-2"></i>
                  Home
                </Nav.Link>
                <Button
                  variant="outline-light"
                  size="sm"
                  className="ms-3 px-3"
                  onClick={handleLogout}
                  style={{
                    border: "1px solid rgba(255,255,255,0.3)",
                    borderRadius: "20px",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(220,53,69,0.8)";
                    e.target.style.borderColor = "rgba(220,53,69,0.8)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "transparent";
                    e.target.style.borderColor = "rgba(255,255,255,0.3)";
                  }}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}