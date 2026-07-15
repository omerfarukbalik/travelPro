import {useState, useEffect} from "react";
import Container from "react-bootstrap/Container";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Button from "react-bootstrap/Button";
import {ButtonGroup, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import {useForm} from "react-hook-form";
import Card from "react-bootstrap/Card";

const baseURL = `${import.meta.env.VITE_APP_API_URL ?? '/api'}/bus`;
var add = '/add';
var get = '/get/';
var edit = '/update/';
var del = '/delete/';

const Bus = () => {
    const [buses, setBuses] = useState([]);
    const [bus, setBus] = useState({id: 0, agency: '', origin: '', destination: ''});
    const [loadError, setLoadError] = useState('');
    const {
        register, resetField,
        handleSubmit, formState: {errors}
    } = useForm();
    const {handleSubmit: handleUpdate} = useForm();
    const [modalAdd, setModalAdd] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);

    const getAllBuses = async () => {
        try {
            const res = await axios.get(baseURL + '/all');
            setBuses(res.data);
            setLoadError('');
        } catch (err) {
            console.log(err);
            setLoadError('Busses could not be loaded. Make sure the backend is running.');
        }
    };

    useEffect(() => {
        axios.get(baseURL + '/all')
            .then((res) => {
                setBuses(res.data);
                setLoadError('');
            })
            .catch((err) => {
                console.log(err);
                setLoadError('Busses could not be loaded. Make sure the backend is running.');
            });
    }, []);

    const onAdd = async (data) => {
        await axios.post(baseURL + add, data)
            .then(() => {
                resetField("agency");
                resetField("origin");
                resetField("destination");
                setModalAdd(false);
                getAllBuses();
            })
            .catch((err) => console.log(err));
    };

    const onUpdate = async (cid) => {
        await axios.get(baseURL + get + cid)
            .then((res) => setBus(res.data))
            .catch((err) => console.log(err));
        setModalUpdate(true);
    };

    const onUpdateSet = async () => {
        await axios.put(baseURL + edit + bus.id, bus)
            .then(() => getAllBuses())
            .catch((err) => console.log(err));
        setModalUpdate(false);
    };

    const onDelete = (cid) => {
        let conf = confirm('Busses ' + cid + ' will be deleted!');
        if (conf === true) {
            axios.delete(baseURL + del + cid)
                .then(() => getAllBuses())
                .catch((err) => console.log(err));
        }
        ;
    };

    return (
        <div>
            {/* Modal for adding new bus */}
            <Modal show={modalAdd} onHide={() => setModalAdd(false)}>
                <Modal.Header closeButton>ADD BUSSES</Modal.Header>
                <div>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleSubmit(onAdd)}>
                                <Form.Group className="mb-3" controlId="agency">
                                    <Form.Control type="text" placeholder="Agency"
                                                  {...register("agency", {required: true})}/>
                                    {errors.agency && <p style={{color: 'red'}}>Agency is required</p>}
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="origin">
                                    <Form.Control type="text" placeholder="Origin"
                                                  {...register("origin", {required: true})}/>
                                    {errors.origin && <p style={{color: 'red'}}>Origin is required</p>}
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="destination">
                                    <Form.Control type="text" placeholder="Destination"
                                                  {...register("destination", {required: true})}/>
                                    {errors.destination && <p style={{color: 'red'}}>Destination is required</p>}
                                </Form.Group>
                                <Button variant="primary" type="submit" style={{float: "right"}}>Add</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </Modal>

            {/* Modal for updating a bus */}
            <Modal show={modalUpdate} onHide={() => {
                setModalUpdate(false)
            }}>
                <Modal.Header closeButton>UPDATE BUSSES</Modal.Header>
                <div>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleUpdate(onUpdateSet)}>
                                <Form.Group className="mb-3" controlId="cid">
                                    <Form.Control type="text" value={bus.id} disabled/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="agency">
                                    <Form.Control type="text" placeholder="Agency" value={bus.agency}
                                                  onChange={(e) =>
                                                      setBus({...bus, agency: e.target.value})}/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="origin">
                                    <Form.Control type="text" placeholder="Origin" value={bus.origin}
                                                  onChange={(e) =>
                                                      setBus({...bus, origin: e.target.value})}/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="destination">
                                    <Form.Control type="text" placeholder="Destination" value={bus.destination}
                                                  onChange={(e) =>
                                                      setBus({...bus, destination: e.target.value})}/>
                                </Form.Group>
                                <Button variant="primary" type="submit" style={{float: "right"}}>Update</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </Modal>

            {/* Showing all buses in a table */}
            <Card className="h-30 d-flex flex-column">
                <Card.Header className="position-relative text-center">
                    <span>Busses</span>
                    <Button variant="primary" onClick={() => {
                        setModalAdd(true);
                    }} className="position-absolute top-50 end-0 translate-middle-y me-3">Add</Button>
                </Card.Header>
                <Card.Body style={{minHeight: 0}} className="h-100">
                    <Container fluid className="h-100">

                        {loadError && <p className="text-danger text-center my-4">{loadError}</p>}
                        {!loadError && buses.length === 0 && (
                            <p className="text-center my-4">No busses found. Use Add to create one.</p>
                        )}
                        {!loadError && buses.length > 0 && (
                        <Table striped bordered hover responsive>
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>AGENCY</th>
                                <th>ORIGIN</th>
                                <th>DESTINATION</th>
                                <th>OPERATIONS</th>
                            </tr>
                            </thead>
                            <tbody>
                            {buses.map((bus) => (
                                <tr key={bus.id}>
                                    <td>{bus.id}</td>
                                    <td style={{textAlign: "left"}}>{bus.agency}</td>
                                    <td style={{textAlign: "left"}}>{bus.origin}</td>
                                    <td style={{textAlign: "left"}}>{bus.destination}</td>
                                    <td>
                                        <ButtonGroup className="me-2" aria-label="Update">
                                            <Button variant="outline-warning" onClick={() => {
                                                onUpdate(bus.id)
                                            }}>Update</Button>
                                        </ButtonGroup>
                                        <ButtonGroup className="me-2" aria-label="Delete">
                                            <Button variant="outline-danger" onClick={() => {
                                                onDelete(bus.id)
                                            }}>Delete</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </Table>
                        )}
                    </Container>
                </Card.Body>
            </Card>
        </div>
    );
};
export default Bus
