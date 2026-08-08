import UserNavBar from "../../components/UserNavBar";
import axios from "axios";
import { useEffect, useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import "../../assets/css/productStylings.css";
import DecodedToken from "../../serveces/DecodedToken";
import { toast, ToastContainer } from "react-toastify";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleSearch = (e) => {
        const input = e.target.value.toLowerCase();

        const filtered = products.filter((product) =>
            product.name.toLowerCase().includes(input)
        );

        setFilteredProducts(filtered);
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:4000/api/get-all-products",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);

            // If API returns:
            // { GetAllProducts: [...] }

            const productData =
                response.data.GetAllProducts || response.data;

            setProducts(productData);
            setFilteredProducts(productData);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const addToCart = async (id) => {
        const userId = localStorage.getItem("id");
        const token = localStorage.getItem("token");
        console.log("User ID:", userId);
        console.log("Product ID:", id);


        try {
            const response = await axios.post(
                "http://localhost:4000/api/cart/add-product-to-cart",
                {
                    userId,
                    productId: id,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            console.log(response.data);
            toast.success("Product added to cart successfully");
        } catch (error) {
            console.error("Error adding product to cart:", error);
        }

    }


    return (
        <>
            <UserNavBar />

            <main className="products-page">
                <section className="products-section">
                    <Row>
                        {/* Left Sidebar */}
                        <Col lg={3} md={4} className="mb-4 ">
                            <section className="search-sidebar">
                                <h4 className="mb-4">Search Products</h4>

                                <Form.Control
                                    type="text"
                                    placeholder="Search products..."
                                    onChange={handleSearch}
                                />
                            </section>
                        </Col>

                        {/* Products */}
                        <Col lg={9} md={8}>
                            <section className="products-display">
                                <h2 className="mb-4">Our Products</h2>

                                {loading ? (
                                    <h4 className="text-center">Loading Products...</h4>
                                ) : filteredProducts.length > 0 ? (
                                    <Row className="g-4">
                                        {filteredProducts.map((item) => (
                                            <Col
                                                key={item._id}
                                                lg={4}
                                                md={6}
                                                sm={6}
                                                xs={12}
                                            >
                                                <div className="product-card">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="product-image"
                                                    />

                                                    <div className="product-body">
                                                        <h5>{item.name}</h5>
                                                        <p>{item.about}</p>
                                                    </div>

                                                    <div className="product-footer">
                                                        <button className="btn btn-success">
                                                            Buy Now
                                                        </button>

                                                        <button className="btn btn-outline-primary" onClick={() => addToCart(item._id)}>
                                                            Add to Cart
                                                        </button>
                                                        <ToastContainer />
                                                    </div>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                ) : (
                                    <h4 className="text-center">No Products Found</h4>
                                )}
                            </section>
                        </Col>
                    </Row>
                </section>
            </main>
        </>
    );
};

export default Products;