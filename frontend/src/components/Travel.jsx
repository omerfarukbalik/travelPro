import {useState, useEffect} from "react";
import Container from "react-bootstrap/Container";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Button from "react-bootstrap/Button";
import Moment from 'moment';
import Card from "react-bootstrap/Card";
import {ButtonGroup, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import {useForm} from "react-hook-form";

const baseURL = `${import.meta.env.VITE_APP_API_URL ?? '/api'}`;
const travelURL = `${baseURL}/travel`;
const passengerURL = `${baseURL}/passenger`;
const busURL = `${baseURL}/bus`;
const add = '/add';
const get = '/get/';
const edit = '/update/';
const del = '/delete/';

const emptyTravel = {
    id: 0,
    passengerId: '',
    busId: '',
    date: '',
    time: '',
    price: '',
    seat: '',
};

const normalizeTime = (time) => {
    if (!time) {
        return '';
    }
    return time.length === 5 ? `${time}:00` : time;
};

const formatDateInput = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    let day = digits.slice(0, 2);
    let month = digits.slice(2, 4);
    const year = digits.slice(4, 8);

    if (day.length === 2) {
        day = String(Math.min(Number(day), 31)).padStart(2, '0');
    }

    if (month.length === 2) {
        month = String(Math.min(Number(month), 12)).padStart(2, '0');
    }

    if (digits.length <= 2) {
        return day;
    }
    if (digits.length <= 4) {
        return `${day}/${month}`;
    }
    return `${day}/${month}/${year}`;
};

const buildTravelPayload = (data) => ({
    date: data.date ? Moment(data.date, 'DD/MM/YYYY').format('YYYY-MM-DD') : '',
    time: normalizeTime(data.time),
    price: data.price,
    seat: data.seat,
    passenger: {id: Number(data.passengerId)},
    bus: {id: Number(data.busId)},
});

const Travel = () => {
    const [travels, setTravels] = useState([]);
    const [passengers, setPassengers] = useState([]);
    const [buses, setBuses] = useState([]);
    const [travel, setTravel] = useState(emptyTravel);
    const {
        register,
        reset,
        handleSubmit,
        formState: {errors}
    } = useForm();
    const [modalAdd, setModalAdd] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);

    const getAllTravels = async () => {
        await axios.get(travelURL + '/all')
            .then((res) => setTravels(res.data))
            .catch((err) => console.log(err));
    };

    const getOptions = async () => {
        await Promise.all([
            axios.get(passengerURL + '/all'),
            axios.get(busURL + '/all'),
        ])
            .then(([passengerRes, busRes]) => {
                setPassengers(passengerRes.data);
                setBuses(busRes.data);
            })
            .catch((err) => console.log(err));
    };

    useEffect(() => {
        getAllTravels();
        getOptions();
    }, []);

    const onAdd = async (data) => {
        await axios.post(travelURL + add, buildTravelPayload(data))
            .then(() => {
                reset(emptyTravel);
                setModalAdd(false);
                getAllTravels();
            })
            .catch((err) => console.log(err));
    };

    const onUpdate = async (id) => {
        await axios.get(travelURL + get + id)
            .then((res) => {
                const selectedTravel = {
                    id: res.data.id,
                    passengerId: res.data.passengerDTO?.id ?? '',
                    busId: res.data.busDTO?.id ?? '',
                    date: res.data.date ? Moment(res.data.date).format('DD/MM/YYYY') : '',
                    time: res.data.time ?? '',
                    price: res.data.price ?? '',
                    seat: res.data.seat ?? '',
                };
                setTravel(selectedTravel);
                setModalUpdate(true);
            })
            .catch((err) => console.log(err));
    };

    const onUpdateSet = async () => {
        await axios.put(travelURL + edit + travel.id, buildTravelPayload(travel))
            .then(() => {
                setModalUpdate(false);
                getAllTravels();
            })
            .catch((err) => console.log(err));
    };

    const onDelete = (id) => {
        const conf = confirm('Booking ' + id + ' will be deleted!');
        if (conf === true) {
            axios.delete(travelURL + del + id)
                .then(() => getAllTravels())
                .catch((err) => console.log(err));
        }
    };

    return (
        <div>
            <Modal show={modalAdd} onHide={() => setModalAdd(false)}>
                <Modal.Header closeButton>ADD BOOKING</Modal.Header>
                <Card>
                    <Card.Body>
                        <Form onSubmit={handleSubmit(onAdd)}>
                            <Form.Group className="mb-3" controlId="passenger">
                                <Form.Select {...register("passengerId", {required: true})}>
                                    <option value="">Select passenger</option>
                                    {passengers.map((passenger) => (
                                        <option value={passenger.id} key={passenger.id}>
                                            {passenger.address ?? passenger.name}
                                        </option>
                                    ))}
                                </Form.Select>
                                {errors.passengerId && <p style={{color: 'red'}}>Passenger is required</p>}
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="bus">
                                <Form.Select {...register("busId", {required: true})}>
                                    <option value="">Select bus</option>
                                    {buses.map((bus) => (
                                        <option value={bus.id} key={bus.id}>
                                            {bus.agency}
                                        </option>
                                    ))}
                                </Form.Select>
                                {errors.busId && <p style={{color: 'red'}}>Bus is required</p>}
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="date">
                                <Form.Control type="text" placeholder="DD/MM/YYYY" maxLength={10} {...register("date", {
                                    required: true,
                                    pattern: /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/(19|20)\d\d$/,
                                    onChange: (e) => {
                                        e.target.value = formatDateInput(e.target.value);
                                    },
                                })}/>
                                {errors.date && <p style={{color: 'red'}}>Date is required (DD/MM/YYYY)</p>}
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="time">
                                <Form.Control type="text" placeholder="15:00" maxLength={5}
                                              {...register("time", {
                                                  required: true,
                                                  pattern: /^([01]\d|2[0-3]):[0-5]\d$/,
                                              })}/>
                                {errors.time && <p style={{color: 'red'}}>Time is required</p>}
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="price">
                                <Form.Control type="text" placeholder="Price" {...register("price", {required: true})}/>
                                {errors.price && <p style={{color: 'red'}}>Price is required</p>}
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="seat">
                                <Form.Control type="text" placeholder="Seat" {...register("seat", {required: true})}/>
                                {errors.seat && <p style={{color: 'red'}}>Seat is required</p>}
                            </Form.Group>
                            <Button variant="primary" type="submit" style={{float: "right"}}>Add</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Modal>

            <Modal show={modalUpdate} onHide={() => setModalUpdate(false)}>
                <Modal.Header closeButton>UPDATE BOOKING</Modal.Header>
                <Card>
                    <Card.Body>
                        <Form onSubmit={(event) => {
                            event.preventDefault();
                            onUpdateSet();
                        }}>
                            <Form.Group className="mb-3" controlId="travelId">
                                <Form.Control type="text" value={travel.id} disabled/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updatePassenger">
                                <Form.Select value={travel.passengerId} onChange={(e) =>
                                    setTravel({...travel, passengerId: e.target.value})}>
                                    <option value="">Select passenger</option>
                                    {passengers.map((passenger) => (
                                        <option value={passenger.id} key={passenger.id}>
                                            {passenger.address ?? passenger.name}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updateBus">
                                <Form.Select value={travel.busId} onChange={(e) =>
                                    setTravel({...travel, busId: e.target.value})}>
                                    <option value="">Select bus</option>
                                    {buses.map((bus) => (
                                        <option value={bus.id} key={bus.id}>
                                            {bus.agency}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updateDate">
                                <Form.Control type="text" placeholder="DD/MM/YYYY" maxLength={10} value={travel.date} onChange={(e) =>
                                    setTravel({...travel, date: formatDateInput(e.target.value)})}/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updateTime">
                                <Form.Control type="text" placeholder="15:00" maxLength={5} value={travel.time.slice(0, 5)} onChange={(e) =>
                                    setTravel({...travel, time: e.target.value})}/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updatePrice">
                                <Form.Control type="text" placeholder="Price" value={travel.price} onChange={(e) =>
                                    setTravel({...travel, price: e.target.value})}/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="updateSeat">
                                <Form.Control type="text" placeholder="Seat" value={travel.seat} onChange={(e) =>
                                    setTravel({...travel, seat: e.target.value})}/>
                            </Form.Group>
                            <Button variant="primary" type="submit" style={{float: "right"}}>Update</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Modal>

            <Card className="h-30 d-flex flex-column">
                <Card.Header className="position-relative text-center">
                    <span>Bookings</span>
                    <Button variant="primary" onClick={() => setModalAdd(true)}
                            className="position-absolute top-50 end-0 translate-middle-y me-3">Add</Button>
                </Card.Header>
                <Card.Body style={{minHeight: 0}} className="h-100">
                    <Container fluid className="h-100">
                        <Table striped bordered hover responsive>
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>PASSENGER</th>
                                <th>BUS</th>
                                <th>DATE</th>
                                <th>TIME</th>
                                <th>PRICE</th>
                                <th>SEAT</th>
                                <th>OPERATIONS</th>
                            </tr>
                            </thead>
                            <tbody>
                            {travels.map((travel) => (
                                <tr key={travel.id}>
                                    <td>{travel.id}</td>
                                    <td style={{textAlign: "left"}}>{travel.passengerDTO?.address ?? travel.passengerDTO?.name ?? '-'}</td>
                                    <td style={{textAlign: "left"}}>{travel.busDTO?.agency ?? '-'}</td>
                                    <td style={{textAlign: "left"}}>{travel.date ? Moment(travel.date).format('DD/MM/YYYY') : '-'}</td>
                                    <td style={{textAlign: "left"}}>{travel.time ? travel.time.slice(0, 5) : '-'}</td>
                                    <td style={{textAlign: "left"}}>{travel.price}</td>
                                    <td style={{textAlign: "left"}}>{travel.seat}</td>
                                    <td>
                                        <ButtonGroup className="me-2" aria-label="Update">
                                            <Button variant="outline-warning" onClick={() => onUpdate(travel.id)}>Update</Button>
                                        </ButtonGroup>
                                        <ButtonGroup className="me-2" aria-label="Delete">
                                            <Button variant="outline-danger" onClick={() => onDelete(travel.id)}>Delete</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </Table>
                    </Container>
                </Card.Body>
            </Card>
        </div>
    );
};
export default Travel
