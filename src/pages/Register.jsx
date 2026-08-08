import { Form, Row, Col } from "react-bootstrap";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
const Register = () => {

    const [details, setDetails] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phoneNo: "",
        role: "",
        address: "",
        state: "",
        otp: ""
    })
    const navigate = useNavigate();

    const handleChange = (e) => {
        setDetails({ ...details, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();

            if (!details.otp) {
                toast.error("Please enter the OTP sent to your email");
                return;
            }

            const response = await axios.post("http://localhost:4000/api/register", {
                ...details,
                otp: Number(details.otp),
            });
            console.log(response);
            toast.success("Registration successful");
            setTimeout(() => {
                navigate("/login");
            }, 3000);
        }
        catch (error) {
            console.log(error);
            const message = error.response?.data?.message || "Registration failed";
            toast.error(message);
        }
    }
    const otpHandler = async () => {
        try {
            if (details.email !== "" && details.email.includes("@gmail.com")) {
                await axios.post("http://localhost:4000/api/send-otp", { email: details.email })
                toast.success("OTP sent successfully");
            }
            else {
                toast.error("Please enter email");
            }
        }
        catch (error) {
            console.log(error);
            const message = error.response?.data?.message || "Failed to send OTP";
            toast.error(message);
        }
    }
    return (
        <div className="form-container">
            <Form onSubmit={handleSubmit}>
                <h1>Registeration Form</h1>
                <Row className="my-2">
                    <Col>
                        <Form.Group >
                            <Form.Label htmlFor="firstName">First Name</Form.Label>
                            <Form.Control onChange={handleChange} name="firstName" id="firstName" maxLength={10} minLength={3} required type="text" placeholder="Enter First Name" />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group >
                            <Form.Label htmlFor="lastName">Last Name</Form.Label>
                            <Form.Control onChange={handleChange} name="lastName" id="firstName" maxLength={10} minLength={3} required type="text" placeholder="Enter Last Name" />
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group >
                            <Form.Label htmlFor="email">Email</Form.Label>
                            <Form.Control onChange={handleChange} name="email" id="email" type="email" required placeholder="Enter Email" />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group >
                            <Form.Label htmlFor="password">Password</Form.Label>
                            <Form.Control onChange={handleChange} name="password" id="password" type="password" required minLength={6} placeholder="Enter Password" />
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="phn">Phone No</Form.Label>
                            <Form.Control onChange={handleChange} name="phoneNo" type="tel" id="phn" required pattern="[6-9]{1}[0-9]{9}" placeholder="+91"></Form.Control>
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="role">Role</Form.Label>
                            <Form.Select onChange={handleChange} name="role" id="role" required>
                                <option value="">Choose role</option>
                                <option value={"user"}>user</option>
                                <option value={"vendor"}>vendor</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="address">Address</Form.Label>
                            <Form.Control onChange={handleChange} name="address" type="text" id="address" required placeholder="address"></Form.Control>
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="state">State</Form.Label>
                            <Form.Select onChange={handleChange} name="state" id="state" required>
                                <option value="">Choose state</option>
                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                <option value="Assam">Assam</option>
                                <option value="Bihar">Bihar</option>
                                <option value="Chhattisgarh">Chhattisgarh</option>
                                <option value="Goa">Goa</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Haryana">Haryana</option>
                                <option value="Himachal Pradesh">Himachal Pradesh</option>
                                <option value="Jharkhand">Jharkhand</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Kerala">Kerala</option>
                                <option value="Madhya Pradesh">Madhya Pradesh</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Manipur">Manipur</option>
                                <option value="Meghalaya">Meghalaya</option>
                                <option value="Mizoram">Mizoram</option>
                                <option value="Nagaland">Nagaland</option>
                                <option value="Odisha">Odisha</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Rajasthan">Rajasthan</option>
                                <option value="Sikkim">Sikkim</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Telangana">Telangana</option>
                                <option value="Tripura">Tripura</option>
                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                <option value="Uttarakhand">Uttarakhand</option>
                                <option value="West Bengal">West Bengal</option>
                                <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                                <option value="Chandigarh">Chandigarh</option>
                                <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                                <option value="Delhi">Delhi</option>
                                <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                                <option value="Ladakh">Ladakh</option>
                                <option value="Lakshadweep">Lakshadweep</option>
                                <option value="Puducherry">Puducherry</option>
                            </Form.Select>

                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <button onClick={otpHandler} className="btn btn-primary" variant="success" type="button">Genarate OTP</button>
                    </Col>
                    <Col>
                        <Form.Control onChange={handleChange} name="otp" type="number" maxLength="6" required placeholder="Enter OTP"></Form.Control>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <button className="btn btn-success my-3" type="submit">Register</button>
                    </Col>
                    <Col>
                        <button className="btn btn-warning my-3" type="reset">Reset</button>
                    </Col>
                </Row>
                <Row>
                    <p className="text-white">
                        Click here to <Link id="link" to="/login">login</Link>
                    </p>
                </Row>

            </Form>

            <ToastContainer />
        </div>
    );
}

export default Register