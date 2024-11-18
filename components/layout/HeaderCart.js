'use client'
import { addQty, deleteCart } from "@/features/shopSlice"
import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"

export default function HeaderCart({ isCartSidebar, handleCartSidebar }) {
    const { cart } = useSelector((state) => state.shop) || {}

    const dispatch = useDispatch()

    // Delete cart item handler
    const deleteCartHandler = (id) => {
        dispatch(deleteCart(id))
    }
    const serviceType = typeof window !== 'undefined' ? localStorage.getItem('service_type') : null;


    // Subtotal and quantity handler
    let total = 0;
    cart?.forEach((item) => {
        const price = item.qty * item.price; // Use item.price directly
        total += price; // Use shorthand for adding
    });

    return (
        <>
            <div className={`tpcartinfo tp-cart-info-area p-relative ${isCartSidebar ? "tp-sidebar-opened" : ""}`}>
                <button className="tpcart__close" onClick={handleCartSidebar}>
                    <i className="fal fa-times" />
                </button>
                <div className="tpcart">
                    <h4 className="tpcart__title">Your Cart</h4>
                    <div className="tpcart__product" style={{ maxHeight: '600px', overflowY: 'auto' }}> {/* Increased maxHeight to 600px */}
                        <div className="tpcart__product-list">
                            <ul>
                                {cart?.map((item, i) => (
                                    <li key={i}>
                                        <div className="tpcart__item">
                                            <div className="tpcart__img">
                                                {/* Updated image path */}
                                                <img src={`https://api.takecare.ltd/${item.service_image_thumbnail}`} alt={item.service_name} />
                                                <div className="tpcart__del" onClick={() => deleteCartHandler(item?.id)}>
                                                    <Link href="#"><i className="far fa-times-circle" /></Link>
                                                </div>
                                            </div>
                                            <div className="tpcart__content">
                                                {/* Updated title field */}
                                                <span className="tpcart__content-title">
                                                    <Link href="/shop-details">{item.service_name}</Link>
                                                </span>
                                                <div className="tpcart__cart-price">
                                                    <span className="quantity">Quantity {item?.qty}  </span>
                                                    {/* Updated price field */}
                                                    {typeof window !== 'undefined' && localStorage.getItem('service_type') !== 'long' && (
                                                        <span className="new-price">x BDT {item?.price}</span>
                                                    )}                                              </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="tpcart__checkout">
                            {typeof window !== 'undefined' && localStorage.getItem('service_type') !== 'long' && (
                                <div className="tpcart__total-price d-flex justify-content-between align-items-center">
                                    <span>Subtotal:</span>
                                    <span className="heilight-price">BDT {total.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="tpcart__checkout-btn">
                                {/*<Link className="tpcart-btn mb-10" href="/cart">View Cart</Link>*/}
                                {serviceType==="long" ? (
                                    <Link className="tpcheck-btn" href="/web-checkout">
                                        Checkout
                                    </Link>
                                ) : (
                                    <Link className="tpcheck-btn" href="/checkout">
                                        Checkout
                                    </Link>
                                )}
                                {/*<Link className="tpcheck-btn" href="/checkout">Checkout</Link>*/}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`cartbody-overlay ${isCartSidebar ? "opened" : ""}`} onClick={handleCartSidebar} />

            {/* Inline CSS for Scrollbar */}
            <style jsx>{`
                .tpcart__product::-webkit-scrollbar {
                    width: 8px; /* Width of the scrollbar */
                }

                .tpcart__product::-webkit-scrollbar-thumb {
                    background: #888; /* Color of the scrollbar thumb */
                    border-radius: 4px; /* Rounded corners for the scrollbar thumb */
                }

                .tpcart__product::-webkit-scrollbar-thumb:hover {
                    background: #555; /* Color of the scrollbar thumb on hover */
                }
            `}</style>
        </>
    )
}