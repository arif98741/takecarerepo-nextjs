'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from "react"
import {useDispatch, useSelector} from "react-redux";
export default function Checkout() {
    const [isLoginToggle, setLoginToggle] = useState(false)
    const handleLoginToggle = () => setLoginToggle(!isLoginToggle)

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

    const [isActive, setIsActive] = useState({
        status: false,
        key: 1,
    })

    const handleClick = (key) => {
        if (isActive.key === key) {
            setIsActive({
                status: false,
            })
        } else {
            setIsActive({
                status: true,
                key,
            })
        }
    }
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
                                                <p className="coupon-text">Quisque gravida turpis sit amet nulla posuere lacinia. Cras sed est
                                                    sit amet ipsum luctus.</p>
                                                <form action="#">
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
                            <form action="#">
                                <div className="row">
                                    <div className="col-lg-6 col-md-12">
                                        <div className="checkbox-form">
                                            <h3>Billing Details</h3>
                                            <div className="row">
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>First Name <span className="required">*</span></label>
                                                        <input type="text" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Last Name <span className="required">*</span></label>
                                                        <input type="text" />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Company Name</label>
                                                        <input type="text" />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Address <span className="required">*</span></label>
                                                        <input type="text" placeholder="Street address" />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <input type="text" placeholder="Apartment, suite, unit etc. (optional)" />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="checkout-form-list">
                                                        <label>Town / City <span className="required">*</span></label>
                                                        <input type="text" placeholder="Town / City" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>State / County <span className="required">*</span></label>
                                                        <input type="text" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Postcode / Zip <span className="required">*</span></label>
                                                        <input type="text" placeholder="Postcode / Zip" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Email Address <span className="required">*</span></label>
                                                        <input type="email" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="checkout-form-list">
                                                        <label>Phone <span className="required">*</span></label>
                                                        <input type="text" placeholder="Postcode / Zip" />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div id="cbox_info" className="checkout-form-list create-account" style={{ display: `${isCboxToggle ? "block" : "none"}` }}>
                                                        <p>Create an account by entering the information below. If you are a returning
                                                            customer please login at the top of the page.</p>
                                                        <label>Account password <span className="required">*</span></label>
                                                        <input type="password" placeholder="password" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12">
                                        <div className="your-order mb-30 ">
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
                                                    {cart?.map((item, index) => (
                                                        <tr key={item.id}>
                                                            <td>{item.service_name}</td>
                                                            <td>Price: {item.price}x1</td>

                                                        </tr>
                                                    ))}

                                                    </tbody>
                                                    <tfoot>
                                                        <tr className="cart-subtotal">
                                                            <th>Cart Subtotal</th>
                                                            <td><span className="amount">Tk. {total}</span></td>
                                                        </tr>
                                                        <tr className="order-total">
                                                            <th>Order Total</th>
                                                            <td><strong><span className="amount">Tk. {total}</span></strong>
                                                            </td>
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
                </div>

            </Layout>
        </>
    )
}