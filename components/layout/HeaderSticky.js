'use client'
import Link from "next/link"
import CartShow from "../elements/CartShow"
<<<<<<< HEAD
=======
import WishListShow from "../elements/WishListShow"

>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
export default function HeaderSticky({ scroll, isCartSidebar, handleCartSidebar }) {
    return (
        <>
            <div id="header-sticky" className={`logo-area tp-sticky-one mainmenu-5 ${scroll ? "header-sticky" : ""}`}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-2 col-lg-3">
                            <div className="logo">
                                <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo" /></Link>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                            <div className="main-menu">
                                <nav>
                                    <ul>
                                        <li><Link href="/">Home</Link></li>
                                        <li><Link href="/contact">Contact</Link></li>
                                        <li
                                            className="menu-contact__info ml-175"
                                            style={{position: "absolute", left: "65%"}}
                                        >
                                            <a href="tel:+8801827370397">📞 +8801827370397</a>
                                        </li>
<<<<<<< HEAD
                                        <li>
                                            <Link href="/sign-in" className="btn btn-outline-primary p-2" style={{ borderColor: "#f5314e", color: "#f5314e", transition: "0.3s" }}
                                                onMouseEnter={(e) => { e.target.style.backgroundColor = "#f5314e"; e.target.style.color = "white"; }}
                                                onMouseLeave={(e) => { e.target.style.backgroundColor = "transparent"; e.target.style.color = "#f5314e"; }}>Log In</Link>
                                        </li>
                                        <li><Link href="/sign-up" className="btn p-2" style={{ backgroundColor: "#f5314e", color: "white", marginLeft: "10px" }}>Sign Up</Link></li>
=======
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                    </ul>
                                </nav>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-9">
                            <div className="header-meta-info d-flex align-items-center justify-content-end">
                                <div className="header-meta__social d-flex align-items-center">
                                    <button className="header-cart p-relative tp-cart-toggle" onClick={handleCartSidebar}>
                                        <i className="fal fa-shopping-cart" />
                                        <CartShow />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
