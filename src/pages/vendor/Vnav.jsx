import { Container, Nav, Navbar, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
const Vnav = () => {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#">ThinkMart</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        <Nav.Link href="#action1">Dashboard</Nav.Link>
                        <Nav.Link href="#action2">About</Nav.Link>
                        <NavDropdown title="Features" id="navbarScrollingDropdown">
                            <NavDropdown.Item href="#action3">Profile</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/addProduct">Add Product</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">
                                Orders
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action3">My Products</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action3">Settings</NavDropdown.Item>

                        </NavDropdown>
                    </Nav>

                    <Button variant="outline-success">LogOut</Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Vnav;