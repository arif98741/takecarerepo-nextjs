'use client'
import CartShow from "@/components/elements/CartShow"
import WishListShow from "@/components/elements/WishListShow"
import Link from "next/link"
import HeaderMobSticky from "../HeaderMobSticky"
import HeaderSticky from "../HeaderSticky"
import HeaderTabSticky from "../HeaderTabSticky"

export default function Header5({ scroll, isMobileMenu, handleMobileMenu, isCartSidebar, handleCartSidebar }) {
    return (
        <>
            <header>
                <div className="header-top theme-bg-2 red-header-top">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-6 d-none  d-lg-block">
                                <div className="headertoplag ">
                                    <div className="menu-top-social">
                                        <Link href="/about">About Us</Link>
                                        <Link href="/sign-in">My account</Link>
                                        <Link href="/wishlist">Wishlist </Link>
                                        <Link href="/track">Order Tracking</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="header-welcome-text text-end">
                                    <span>Enjoy free shipping on orders $100  up.</span>
                                    <Link href="/shop-2">Shop Now<i className="fal fa-long-arrow-right" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="header-sticky" className="logo-area d-none d-xl-block mainmenu-5">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xl-2 col-lg-3">
                                <div className="logo">
                                    <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo" /></Link>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="main-menu">
                                    <nav id="mobile-menu">
                                        <ul>
                                            <li><Link href="/">Home</Link></li>

                                            <li><Link href="/contact">Contact</Link></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-9">
                                <div className="header-meta-info d-flex align-items-center justify-content-end">
                                    <div className="header-meta__social  d-flex align-items-center">
                                        <button className="header-cart p-relative tp-cart-toggle" onClick={handleCartSidebar}>
                                            <i className="fal fa-shopping-cart" />
                                            <CartShow />
                                        </button>
                                        <Link href="/sign-in"><i className="fal fa-user" /></Link>
                                        <Link href="/wishlist" className="header-cart p-relative tp-cart-toggle">
                                            <i className="fal fa-heart" />
                                            <WishListShow />
                                        </Link>
                                    </div>
                                    <div className="header-meta__search-5 ml-25">
                                        <div className="header-search-bar-5">
                                            <form action="#">
                                                <div className="search-info-5 p-relative">
                                                    <button className="header-search-icon-5"><i className="fal fa-search" /></button>
                                                    <input type="text" placeholder="Search products..." />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <HeaderSticky scroll={scroll} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
            <HeaderTabSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
            <HeaderMobSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
        </>
    )
}
