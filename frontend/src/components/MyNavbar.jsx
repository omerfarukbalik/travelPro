import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Dropdown} from "react-bootstrap";

const MyNavbar = (args) => {

    return (
        <>
            <Navbar bg="primary" expand="md" data-bs-theme="dark" className="justify-content-center navbar-top" fixed="top">
                <Container>
                    <Navbar.Brand href="#home">CR</Navbar.Brand>
                    <Nav className="me-auto">
                        <Dropdown>
                            <Dropdown.Toggle id="passenger">Passengers</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('passengers')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                        <Dropdown>
                            <Dropdown.Toggle id="bus">Busses</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('buses')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                        <Dropdown>
                            <Dropdown.Toggle id="travel">Bookings</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('travels')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </Nav>
                </Container>
            </Navbar>
        </>
    );
};
export default MyNavbar;
