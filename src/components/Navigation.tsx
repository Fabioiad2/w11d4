import { Container, Nav, Navbar, NavbarBrand } from "react-bootstrap"
import { Link, useLocation } from "react-router"
import ThemeToggle from "./ThemeToggle"
import { useSelector } from "react-redux"
import type { NewsItem, RootState } from "../types"

const Navigation = (): React.JSX.Element => {
    const { pathname } = useLocation()
     const salvate: NewsItem[] = useSelector((state: RootState) => state.salvate)

    return (
        <Navbar bg="dark" data-bs-theme="dark" expand="lg" sticky="top" className="mb-4 app-navbar">
            <Container>
                <NavbarBrand as={Link} to="/" className="brand">
                    📰 News App
                </NavbarBrand>
                <Navbar.Toggle aria-controls="navbar-main-nav" />
                <Navbar.Collapse id="navbar-main-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/" active={pathname === "/"}>Home</Nav.Link>
                        <Nav.Link as={Link} to="/salvati" active={pathname === "/salvati"}>Salvati {salvate.length}</Nav.Link>
                    </Nav>
                    <ThemeToggle />
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default Navigation