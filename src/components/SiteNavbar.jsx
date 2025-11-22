// src/components/SiteNavbar.jsx
import React, { useState } from "react";
import { Navbar, Nav, Container, ButtonGroup, Button } from "react-bootstrap";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { usePortfolioType } from "../context/TypeContext";

export default function SiteNavbar() {
    const { type, setType } = usePortfolioType();
    const [expanded, setExpanded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleClose = () => setExpanded(false);

    // helper: navigate then smooth-scroll to an element id
    const scrollToId = (id, path = "/") => {
        const doScroll = () => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            handleClose();
        };

        // if we're already on the target path, scroll immediately
        if (window.location.pathname === path) {
            doScroll();
            return;
        }

        // else navigate there then scroll after a small delay
        navigate(path);
        setTimeout(doScroll, 280); // tweak timeout if needed
    };

    // Detect whether we are on the backend route
    const isBackend = location.pathname === "/backend";

    return (
        <Navbar
            bg="dark"
            variant="dark"
            expand="lg"
            className="shadow-sm py-3"
            expanded={expanded}
        >
            <Container>
                {/* Logo left */}
                <Navbar.Brand as={Link} to="/" onClick={() => { setType && setType("cyber"); handleClose(); }} className="logo-brand">
                    NK RIFAT
                </Navbar.Brand>

                <Navbar.Toggle onClick={() => setExpanded((v) => !v)} />

                {/* CENTER NAV - conditional links */}
                <Navbar.Collapse className="justify-content-center">
                    <Nav className="align-items-center gap-4">
                        {/* Home always present (goes to root) */}
                        <Nav.Link as={NavLink} to="/" end onClick={handleClose}>
                            Home
                        </Nav.Link>

                        {isBackend ? (
                            // Backend page center links (only Home / Skills / Projects)
                            <>
                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("backend-skills", "/backend")}
                                >
                                    Skills
                                </Nav.Link>

                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("backend-projects", "/backend")}
                                >
                                    Projects
                                </Nav.Link>
                            </>
                        ) : (
                            // Non-backend (cyber / main) center links (full nav)
                            <>
                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("about", "/")}
                                >
                                    About
                                </Nav.Link>

                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("skills", "/")}
                                >
                                    Skills
                                </Nav.Link>

                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("projects", "/")}
                                >
                                    Projects
                                </Nav.Link>

                                <Nav.Link
                                    as="button"
                                    className="nav-link btn-link"
                                    onClick={() => scrollToId("contact", "/")}
                                >
                                    Contact
                                </Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>

                {/* RIGHT SIDE: Cyber / Backend buttons (keep behaviour) */}
                <div className="d-flex align-items-center">
                    <ButtonGroup size="sm">
                        <Button
                            variant={type === "cyber" ? "primary" : "outline-primary"}
                            onClick={() => {
                                setType && setType("cyber");
                                navigate("/");
                                handleClose();
                            }}
                        >
                            Cyber Security
                        </Button>

                        <Button
                            as={Link}
                            to="/backend"
                            variant={type === "backend" ? "primary" : "outline-primary"}
                            onClick={() => {
                                setType && setType("backend");
                                // navigating is handled by Link; close navbar
                                handleClose();
                            }}
                        >
                            Backend
                        </Button>
                    </ButtonGroup>
                </div>
            </Container>
        </Navbar>
    );
}
