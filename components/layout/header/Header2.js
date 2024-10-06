'use client'
import CartShow from "@/components/elements/CartShow"
import WishListShow from "@/components/elements/WishListShow"
import Link from "next/link"
import {useState} from "react"
import HeaderMobSticky from "../HeaderMobSticky"
import HeaderSticky from "../HeaderSticky"
import HeaderTabSticky from "../HeaderTabSticky"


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
                <div className="logo-area mt-30 d-none d-xl-block">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xl-2 col-lg-3">
                                <div className="logo">
                                    <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo"/></Link>
                                </div>
                            </div>
                            <div className="col-xl-10 col-lg-9">
                                <div className="header-meta-info d-flex align-items-center justify-content-between">
                                    <div className="header-search-bar">
                                        <form action="#">
                                            <div className="search-info p-relative">
                                                {/*<button className="header-search-icon"><i className="fal fa-search"/>*/}
                                                {/*</button>*/}
                                                {/*<input type="text" placeholder="Search services..."/>*/}
                                            </div>
                                        </form>
                                    </div>
                                    <div className="header-meta header-brand d-flex align-items-center">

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

                                <div className="col-xl-7 col-lg-6">
                                    <div className="main-menu">
                                        <nav id="mobile-menu">
                                            <ul>
                                                <li><Link href="/">Home</Link></li>

                                                <li><Link href="/contact">Contact</Link></li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3">
                                    <div className="menu-contact">
                                        <ul>
                                            <li>
                                                <div className="menu-contact__item">
                                                    <div className="menu-contact__icon">
                                                        <i className="fal fa-phone"/>
                                                    </div>
                                                    <div className="menu-contact__info">
                                                        <Link href="/tel:+8801827370397">+8801827370397</Link>
                                                    </div>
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
            <HeaderSticky scroll={scroll} isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
            <HeaderTabSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                             isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
            <HeaderMobSticky scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}
                             isCartSidebar={isCartSidebar} handleCartSidebar={handleCartSidebar}/>
        </>
    )
}
