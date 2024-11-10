'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {reloadCart, removeCart} from "@/features/shopSlice";
import {toast} from "react-toastify";

export default function Checkout() {
    const [isLoginToggle, setLoginToggle] = useState(false)
    const handleLoginToggle = () => setLoginToggle(!isLoginToggle)
    const [basisType, setBasisType] = useState("hourly"); // Default value set to 'hourly'
    const [serviceDuration, setServiceDuration] = useState(1); // Default duration set to 1

// Handler for basis type change
    const handleBasisTypeChange = (e) => {
        setBasisType(e.target.value);
        setServiceDuration(1); // Reset duration when basis type changes
    };

// Handler for service duration change
    const handleServiceDurationChange = (e) => {
        setServiceDuration(e.target.value);
    };
    const [serviceDate, setServiceDate] = useState("");

    const handleDateChange = (event) => {
        setServiceDate(event.target.value);
    };

    const [isCuponToggle, setCuponToggle] = useState(false)
    const handleCuponToggle = () => setCuponToggle(!isCuponToggle)

    const [isCboxToggle, setCboxToggle] = useState(false)
    const handleCboxToggle = () => setCboxToggle(!isCboxToggle)

    const [isShipToggle, setShipToggle] = useState(false)
    const handleShipToggle = () => setShipToggle(!isShipToggle)

    const { cart } = useSelector((state) => state.shop) || {}
    let total = 0;
    const dispatch = useDispatch(); // Initialize useDispatch

    // Correct price calculation
    cart?.forEach((item) => {
        const price = item.qty * item.price; // Use item.price directly
        total += price; // Accumulate total
    });

    const [loading, setLoading] = useState(false);
    // Form states
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [instruction, setInstruction] = useState("");
    const [address, setAddress] = useState("");
    const [apartment, setApartment] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [postcode, setPostcode] = useState("");

    // Handle order submission
    const handleSubmit = async (e) => {
        console.log(1)
        e.preventDefault();
        setLoading(true); // Start loader

        const services = cart.map(item => item.id); // Array of service IDs
        const bookingAddress = `${address}, ${apartment}, ${city}, ${state}, ${postcode}`;

        const payload = {
            name: `${firstName} ${lastName}`,
            phone: phone,
            email: email,
            services: JSON.stringify(services), // Convert services array to JSON
            instruction: instruction,
            booking_address: bookingAddress,
            basis_type: basisType, // Add basis type to payload
            shift_duration: serviceDuration, // Add service duration to payload
            booking_date: serviceDate,
        };

        console.log(payload)
        try {
            const response = await axios.post('https://cors-proxy.fringe.zone/https://api.takecare.ltd/api/v1/web-orders', payload);
            console.log("Order submitted successfully:", response.data);
            dispatch(removeCart())
            setFirstName("");
            setLastName("");
            setPhone("");
            setEmail("");
            setInstruction("");
            setAddress("");
            setApartment("");
            setCity("");
            setState("");
            setPostcode("");
            toast.success("Order placed successfully! Our team will contact you.", {
                autoClose: 5000, // Increase the time to 5 seconds
            });
        } catch (error) {
            toast.error("We couldn't place your order");
            console.error("Error submitting the order:", error);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Layout headerStyle={3} footerStyle={1} breadcrumbTitle="Checkout">
                <div>
                    <section className="coupon-area pt-80 pb-30 wow fadeInUp" data-wow-duration=".8s" data-wow-delay=".2s">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="coupon-accordion">
                                        {/* ACCORDION START */}
                                        <div id="checkout-login" className="coupon-content" style={{ display: `${isLoginToggle ? "block" : "none"}` }}>
                                            <div className="coupon-info">
                                                <p className="coupon-text">Quisque gravida turpis sit amet nulla posuere lacinia. Cras sed est sit amet ipsum luctus.</p>
                                                <form onSubmit={handleSubmit}>
                                                    <p className="form-row-first">
                                                        <label>Username or email <span className="required">*</span></label>
                                                        <input type="text" />
                                                    </p>
                                                    <p className="form-row-last">
                                                        <label>Password <span className="required">*</span></label>
                                                        <input type="text" />
                                                    </p>
                                                    <p className="form-row">
                                                        <button className="tp-btn tp-color-btn" type="submit">Login</button>
                                                        <label>
                                                            <input type="checkbox" />
                                                            Remember me
                                                        </label>
                                                    </p>
                                                    <p className="lost-password">
                                                        <Link href="#">Lost your password?</Link>
                                                    </p>
                                                </form>
                                            </div>
                                        </div>
                                        {/* ACCORDION END */}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="coupon-accordion">
                                        {/* ACCORDION START */}
                                        <div id="checkout_coupon" className="coupon-checkout-content" style={{ display: `${isCuponToggle ? "block" : "none"}` }}>
                                            <div className="coupon-info">
                                                <form action="#">
                                                    <p className="checkout-coupon">
                                                        <input type="text" placeholder="Coupon Code" />
                                                        <button className="tp-btn tp-color-btn" type="submit">Apply Coupon</button>
                                                    </p>
                                                </form>
                                            </div>
                                        </div>
                                        {/* ACCORDION END */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* coupon-area end */}
                    {/* checkout-area start */}
                    <section className="checkout-area pb-50 wow fadeInUp" data-wow-duration=".8s" data-wow-delay=".2s">
                        <div className="container">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-lg-6 col-md-12">
                                        <div className="checkbox-form">
                                            <div className="col-md-6">
                                                <div className="checkout-form-list">
                                                    <h4 className="mb-3">Select Basis Type</h4>
                                                    <div className="basis-type-options">
                                                        <label className="basis-type-option">
                                                            <input
                                                                type="radio"
                                                                value="hourly"
                                                                checked={basisType === "hourly"}
                                                                onChange={handleBasisTypeChange}
                                                            />
                                                            <span>Hourly</span>
                                                        </label>
                                                        <label className="basis-type-option">
                                                            <input
                                                                type="radio"
                                                                value="daily"
                                                                checked={basisType === "daily"}
                                                                onChange={handleBasisTypeChange}
                                                            />
                                                            <span>Daily</span>
                                                        </label>
                                                        <label className="basis-type-option">
                                                            <input
                                                                type="radio"
                                                                value="monthly"
                                                                checked={basisType === "monthly"}
                                                                onChange={handleBasisTypeChange}
                                                            />
                                                            <span>Monthly</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className="checkout-form-list mt-4">
                                                    <h4>Enter Service Duration</h4>
                                                    {basisType === "hourly" && (
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            max="24"
                                                            value={serviceDuration}
                                                            onChange={handleServiceDurationChange}
                                                            placeholder="Enter duration in hours (1-24)"
                                                            className="form-control"
                                                        />
                                                    )}
                                                    {basisType === "daily" && (
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            max="30"
                                                            value={serviceDuration}
                                                            onChange={handleServiceDurationChange}
                                                            placeholder="Enter duration in days (1-30)"
                                                            className="form-control"
                                                        />
                                                    )}
                                                    {basisType === "monthly" && (
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            max="12"
                                                            value={serviceDuration}
                                                            onChange={handleServiceDurationChange}
                                                            placeholder="Enter duration in months (1-12)"
                                                            className="form-control"
                                                        />
                                                    )}
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <div className="checkout-form-list">
                                                    <h4>Select Service Date & Time</h4>
                                                    <input
                                                        name="serviceDate"
                                                        type="datetime-local"
                                                        className="form-control"
                                                        placeholder="Choose date and time"
                                                        value={serviceDate}
                                                        onChange={handleDateChange}
                                                    />
                                                </div>
                                            </div>

                                            <h3>Billing Details</h3>
                                            <div className="row">
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>First Name <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            value={firstName}
                                                            onChange={(e) => setFirstName(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Last Name <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            value={lastName}
                                                            onChange={(e) => setLastName(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Instruction</label>
                                                        <input
                                                            type="text"
                                                            value={instruction}
                                                            onChange={(e) => setInstruction(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Address <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            placeholder="Street address"
                                                            value={address}
                                                            onChange={(e) => setAddress(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <input
                                                            type="text"
                                                            placeholder="Apartment, suite, unit etc. (optional)"
                                                            value={apartment}
                                                            onChange={(e) => setApartment(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Town / City <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            placeholder="Town / City"
                                                            value={city}
                                                            onChange={(e) => setCity(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>State / County <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            value={state}
                                                            onChange={(e) => setState(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Postcode / Zip <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            placeholder="Postcode / Zip"
                                                            value={postcode}
                                                            onChange={(e) => setPostcode(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Email Address <span className="required">*</span></label>
                                                        <input
                                                            type="email"
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Phone <span className="required">*</span></label>
                                                        <input
                                                            type="text"
                                                            value={phone}
                                                            onChange={(e) => setPhone(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="payment-method">
                                                        <div>
                                                            {loading ? (
                                                                <div className="loader">Loading...</div>
                                                            ) : (
                                                                <button
                                                                    className="tp-btn tp-color-btn"
                                                                    type="submit"
                                                                    style={{
                                                                        backgroundColor: '#28a745',
                                                                        color: '#fff',
                                                                        cursor: 'pointer',
                                                                        opacity: 1
                                                                    }}
                                                                >
                                                                    Place Order
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-12">
                                        <div className="your-order">
                                            <h3>Your order</h3>
                                            <div className="your-order-table table-responsive">
                                                <table>
                                                    <thead>
                                                    <tr>
                                                        <th className="product-name">Service</th>
                                                        <th className="product-total">Total</th>
                                                    </tr>
                                                    </thead>
                                                    <tbody>
                                                    {cart?.map((item) => (
                                                        <tr key={item.id} className="cart_item">
                                                            <td className="product-name">
                                                                {item.name} <strong className="product-quantity">{item.service_name} × {item.qty}</strong>
                                                            </td>
                                                            <td className="product-total">
                                                                <span className="amount">TK. {(item.qty * item.price).toFixed(2)}</span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    </tbody>
                                                    <tfoot>
                                                    <tr className="order-total">
                                                        <th>Total</th>
                                                        <td><strong><span className="amount">TK. {total.toFixed(2)}</span></strong></td>
                                                    </tr>
                                                    </tfoot>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </section>
                    {/* checkout-area end */}
                </div>
            </Layout>
        </>
    );
}