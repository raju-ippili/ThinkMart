import { useEffect, useState } from "react";
import axios from "axios";
import UserNavBar from "../../components/UserNavBar";
import "../../assets/css/cartStyling.css";
import { toast, ToastContainer } from "react-toastify";

const Cart = () => {
    const [cartProducts, setCartProducts] = useState([]);

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("id");

    useEffect(() => {
        fetchCartProducts();
    }, []);

    const fetchCartProducts = async () => {
        try {
            const response = await axios.get(
                `http://localhost:4000/api/cart/get-cart-products-by-user-id/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setCartProducts(response.data.products || []);
        } catch (error) {
            console.error(error);
        }
    };

    const updateQuantity = async (productId, quantity) => {
        // Don't allow quantity below 1
        if (quantity < 1) return;

        try {
            await axios.put(
                "http://localhost:4000/api/cart/update-quantity",
                {
                    userId,
                    productId,
                    quantity,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // Update UI instantly
            setCartProducts((prev) =>
                prev.map((item) =>
                    item.product._id === productId
                        ? { ...item, quantity }
                        : item
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    const removeCartItem = async (id) => {
        try {
            const userId = localStorage.getItem("id");
            const token = localStorage.getItem("token");
            const ProductId = id;
            await axios.delete(`http://localhost:4000/api/cart/remove-product-from-cart?userId=${userId}&productId=${ProductId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log("Product removed from cart successfully");
            toast.success("Product removed from cart successfully");
            fetchCartProducts();

        }
        catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <UserNavBar />

            <section className="cart-page">
                <h2 className="cart-title">My Cart</h2>

                <section className="cart-container">
                    {cartProducts.length > 0 ? (
                        cartProducts.map((item) => (
                            <div key={item.product._id} className="cart-item">

                                {/* Left Section - Image */}
                                <div className="cart-image-section">
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="cart-image"
                                    />
                                </div>

                                {/* Center Section - Details */}
                                <div className="cart-details-section">
                                    <h4>{item.product.name}</h4>

                                    <p>{item.product.about}</p>

                                    <h5>₹ {item.product.price}</h5>
                                </div>

                                {/* Right Section - Actions */}
                                <div className="cart-actions-section">

                                    <div className="quantity-box">
                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.product._id,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.product._id,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeCartItem(item.product._id)}
                                    >
                                        Remove
                                    </button>

                                    <ToastContainer />
                                </div>

                            </div>
                        ))
                    ) : (
                        <h4>Your cart is empty.</h4>
                    )}
                </section>
            </section>
        </>
    );
};

export default Cart;