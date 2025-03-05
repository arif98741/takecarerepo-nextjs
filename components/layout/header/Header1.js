'use client'
import CartShow from "@/components/elements/CartShow"
import WishListShow from "@/components/elements/WishListShow"
import Link from "next/link"
<<<<<<< HEAD
import { useState } from "react"
=======
import {useState} from "react"
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
import HeaderMobSticky from "../HeaderMobSticky"
import HeaderSticky from "../HeaderSticky"
import HeaderTabSticky from "../HeaderTabSticky"

<<<<<<< HEAD
export default function Header1({ scroll, isMobileMenu, handleMobileMenu, isCartSidebar, handleCartSidebar }) {
    const [isToggled, setToggled] = useState(true)
    return (
        <>
            <header>
=======

export default function Header1({scroll, isMobileMenu, handleMobileMenu, isCartSidebar, handleCartSidebar}) {
    const [isToggled, setToggled] = useState(true)
    const handleToggle = () => setToggled(!isToggled)
    return (
        <>
            <header>
                {/*<div className="header-top space-bg">*/}
                {/*    <div className="container">*/}
                {/*        <div className="row">*/}
                {/*            <div className="col-12">*/}
                {/*                <div className="header-welcome-text text-start ">*/}
                {/*                    <span>Welcome to our international shop! Enjoy free shipping on orders $100  up.</span>*/}
                {/*                    <Link href="/shop">Shop Now <i className="fal fa-long-arrow-right"/> </Link>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                <div className="logo-area mt-30 d-none d-xl-block">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xl-2 col-lg-3">
                                <div className="logo">
<<<<<<< HEAD
                                    <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo" /></Link>
=======
                                    <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo"/></Link>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                </div>
                            </div>
                            <div className="col-xl-10 col-lg-9">
                                <div className="header-meta-info d-flex align-items-center justify-content-between">
                                    <div className="header-search-bar">
                                        <form action="#">
                                            <div className="search-info p-relative">
<<<<<<< HEAD
=======
                                                {/*<button className="header-search-icon"><i className="fal fa-search"/>*/}
                                                {/*</button>*/}
                                                {/*<input type="text" placeholder="Search services..."/>*/}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                            </div>
                                        </form>
                                    </div>
                                    <div className="header-meta header-brand d-flex align-items-center">
<<<<<<< HEAD
                                        <div className="header-meta__social d-flex align-items-center ml-25">
                                            <button className="header-cart p-relative tp-cart-toggle"
                                                onClick={handleCartSidebar}>
                                                <i className="fal fa-shopping-cart" />
                                                <CartShow />
                                            </button>
=======

                                        <div className="header-meta__social d-flex align-items-center ml-25">
                                            <button className="header-cart p-relative tp-cart-toggle"
                                                    onClick={handleCartSidebar}>
                                                <i className="fal fa-shopping-cart"/>
                                                <CartShow/>
                                            </button>
                                            {/*<Link href="/sign-in"><i className="fal fa-user"/></Link>*/}
                                            {/*<Link href="/wishlist" className="header-cart p-relative tp-cart-toggle">*/}
                                            {/*<i className="fal fa-heart" />*/}
                                            {/*<WishListShow />*/}
                                            {/*</Link>*/}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="main-menu-area mt-20 d-none d-xl-block">
                    <div className="for-megamenu p-relative">
                        <div className="container">
                            <div className="row align-items-center">
<<<<<<< HEAD
                                <div className="col-xl-7 col-lg-6">
                                    <div className="main-menu">
                                        <ul>
                                            <li><Link href="/">Home</Link></li>
                                            <li><Link href="/contact">Contact</Link></li>
                                            <li>
                                                <Link href="/sign-in" className="btn btn-outline-primary p-2" style={{ borderColor: "#f5314e", color: "#f5314e", transition: "0.3s" }}
                                                    onMouseEnter={(e) => { e.target.style.backgroundColor = "#f5314e"; e.target.style.color = "white"; }}
                                                    onMouseLeave={(e) => { e.target.style.backgroundColor = "transparent"; e.target.style.color = "#f5314e"; }}>Log In</Link>
                                            </li>
                                            <li><Link href="/sign-up" className="btn p-2" style={{ backgroundColor: "#f5314e", color: "white", marginLeft: "10px" }}>Sign Up</Link></li>
                                        </ul>
=======

                                <div className="col-xl-7 col-lg-6">
                                    <div className="main-menu">
                                        <nav id="mobile-menu">
                                            <ul>
                                                <li><Link href="/">Home</Link></li>

                                                {/*<li className="has-dropdown">*/}
                                                {/*    <Link href="/shop">Shop</Link>*/}
                                                {/*    <ul className="submenu">*/}
                                                {/*        <li><Link href="/shop">Shop</Link></li>*/}
                                                {/*        <li><Link href="/shop-2">Shop 2</Link></li>*/}
                                                {/*        <li><Link href="/shop-details">Shop Details </Link></li>*/}
                                                {/*        <li><Link href="/shop-details-2">Shop Details 2</Link></li>*/}
                                                {/*        <li><Link href="/shop-location">Shop Location</Link></li>*/}
                                                {/*        <li><Link href="/cart">Cart</Link></li>*/}
                                                {/*        <li><Link href="/sign-in">Sign In</Link></li>*/}
                                                {/*        <li><Link href="/checkout">Checkout</Link></li>*/}
                                                {/*        <li><Link href="/wishlist">Wishlist</Link></li>*/}
                                                {/*        <li><Link href="/track">Product Track</Link></li>*/}
                                                {/*    </ul>*/}
                                                {/*</li>*/}
                                                {/*<li className="has-dropdown has-megamenu">*/}
                                                {/*    <Link href="/about">Pages</Link>*/}
                                                {/*    <ul className="submenu mega-menu">*/}
                                                {/*        <li>*/}
                                                {/*            <a className="mega-menu-title">Page layout</a>*/}
                                                {/*            <ul>*/}
                                                {/*                <li><Link href="/shop">Shop filters v1</Link></li>*/}
                                                {/*                <li><Link href="/shop-2">Shop filters v2</Link></li>*/}
                                                {/*                <li><Link href="/shop-details">Shop sidebar</Link></li>*/}
                                                {/*                <li><Link href="/shop-details-2">Shop Right*/}
                                                {/*                    sidebar</Link></li>*/}
                                                {/*                <li><Link href="/shop-location">Shop List view</Link>*/}
                                                {/*                </li>*/}
                                                {/*            </ul>*/}
                                                {/*        </li>*/}
                                                {/*        <li>*/}
                                                {/*            <a className="mega-menu-title">Page layout</a>*/}
                                                {/*            <ul>*/}
                                                {/*                <li><Link href="/about">About</Link></li>*/}
                                                {/*                <li><Link href="/cart">Cart</Link></li>*/}
                                                {/*                <li><Link href="/checkout">Checkout</Link></li>*/}
                                                {/*                <li><Link href="/sign-in">Sign In</Link></li>*/}
                                                {/*                <li><Link href="/sign-in">Log In</Link></li>*/}
                                                {/*            </ul>*/}
                                                {/*        </li>*/}
                                                {/*        <li>*/}
                                                {/*            <a className="mega-menu-title">Page type</a>*/}
                                                {/*            <ul>*/}
                                                {/*                <li><Link href="/track">Product Track</Link></li>*/}
                                                {/*                <li><Link href="/wishlist">Wishlist</Link></li>*/}
                                                {/*                <li><Link href="/not-found">404 / Error</Link></li>*/}
                                                {/*                <li><Link href="/coming-soon">Coming Soon</Link></li>*/}
                                                {/*            </ul>*/}
                                                {/*        </li>*/}
                                                {/*    </ul>*/}
                                                {/*</li>*/}
                                                {/*<li className="has-dropdown">*/}
                                                {/*    <Link href="/blog">Blog</Link>*/}
                                                {/*    <ul className="submenu">*/}
                                                {/*        <li><Link href="/blog">Blog</Link></li>*/}
                                                {/*        <li><Link href="/blog-details">Blog Details</Link></li>*/}
                                                {/*    </ul>*/}
                                                {/*</li>*/}
                                                <li><Link href="/contact">Contact</Link></li>
                                            </ul>
                                        </nav>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3">
                                    <div className="menu-contact">
                                        <ul>
                                            <li>
                                                <div className="menu-contact__item">
                                                    <div className="menu-contact__icon">
<<<<<<< HEAD
                                                        <i className="fal fa-phone" />
                                                    </div>
                                                    <div className="menu-contact__info">
                                                        <a href="tel:+8801827370397">+8801827370397</a>
                                                    </div>
=======
                                                        <i className="fal fa-phone"/>
                                                    </div>
                                                    <div className="menu-contact__info">
                                                        <a href="tel:+8801827370397">+8801827370397</a></div>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
<<<<<<< HEAD
            <HeaderSticky scroll={scroll} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
            <HeaderTabSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
            <HeaderMobSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar} />
=======
            <HeaderSticky scroll={scroll} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
            <HeaderTabSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                             isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
            <HeaderMobSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                             isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
        </>
    )
}
