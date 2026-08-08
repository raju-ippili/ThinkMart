import { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import Vnav from "../vendor/Vnav";

function AddProduct() {
    const [product, setProduct] = useState({
        name: "",
        brand: "",
        price: "",
        image: "",
        about: "",
        quantity: "",
        discount: ""
    });

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted Product:", product);
    };

    return (
        <>
            <Vnav />
            <div div className="form-container">
                <Form onSubmit={handleSubmit}>
                    <Row className="mb-3">
                        <Col >
                            <Form.Group className="mb-3">
                                <Form.Label>Product Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Enter product name"
                                    value={product.name}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>Category</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="category"
                                    placeholder="Enter category"
                                    value={product.category}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">

                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>Brand</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="brand"
                                    placeholder="Enter brand"
                                    value={product.brand}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>


                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>Price</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="price"
                                    placeholder="Enter price"
                                    value={product.price}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Image URL</Form.Label>
                        <Form.Control
                            type="url"
                            name="image"
                            placeholder="Enter image URL"
                            value={product.image}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>About</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="about"
                            placeholder="Enter product description"
                            value={product.about}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Quantity</Form.Label>
                        <Form.Control
                            type="number"
                            name="quantity"
                            placeholder="Enter quantity"
                            value={product.quantity}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Discount (%)</Form.Label>
                        <Form.Control
                            type="text"
                            name="discount"
                            placeholder="Enter discount"
                            value={product.discount}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                        Submit
                    </Button>
                </Form>
            </div>
        </>
    );
}

export default AddProduct;
