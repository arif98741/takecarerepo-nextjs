<<<<<<< HEAD
import Link from "next/link";
import "/public/assets/css/Footer1.css"; // Make sure you create this CSS file

export default function Footer1() {
    return (
        <footer className="footer-area">
            <div className="container">
                {/* Centered Logo Section */}
                <div className="footer-logo-container">
                    <Link href="/">
                        <img src="/assets/img/logo/logo.png" alt="logo" className="footer-logo" />
                    </Link>
                    <p className="footer-text">
                        Get emergency medical service <br />
                        anytime, anywhere by <br />
                        the nearest medical professional through Take Care.
                    </p>
                </div>

                {/* Social Media & Contact Row */}
                <div className="footer-top">
                    {/* Social Media Links */}
                    <div className="footer-social">
                        <Link href="https://www.facebook.com/takecare.ltd"><i className="fab fa-facebook-f" /></Link>
                        <Link href="https://www.linkedin.com/company/takecare-ltd/"><i className="fab fa-linkedin" /></Link>
                        <Link href="https://www.instagram.com/takecare.ltd/"><i className="fab fa-instagram" /></Link>
                        <Link href="https://m.me/101542532314132"><i className="fab fa-facebook-messenger" /></Link>
                        <Link href="https://www.youtube.com/@takecareltd"><i className="fab fa-youtube" /></Link>
                    </div>

                    {/* Contact Section */}
                    <div className="footer-contact">
                        <i className="far fa-phone" />
                        <a href="tel:+8801827370397">+8801827370397</a>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="footer-bottom">
                    <span>
                        Copyright {new Date().getFullYear()}
                        <Link href="/"> ©Take Care Health Ltd.</Link>.
                        All rights reserved. Developed by
                        <Link href="https://takecare.ltd"> Take Care Health Ltd.</Link>.
                    </span>
                </div>
            </div>
        </footer>
    );
=======
import Link from "next/link"

export default function Footer1() {
    return (
        <>
            <footer>
                <div className="footer-area theme-bg pt-65">
                    <div className="container">
                        <div className="main-footer pb-15 mb-30">
                            <div className="row">
                                <div className="col-lg-3 col-md-4 col-sm-6">
                                    <div className="footer-widget footer-col-1 mb-40">
                                        <div className="footer-logo mb-30">
                                            <Link href="/"><img src="/assets/img/logo/logo.png" alt="logo" /></Link>
                                        </div>
                                        <div className="footer-content">
                                            <p>Get emergency medical service <br />at any time anywhere by <br />nearest
                                                medical professional through Take Care.</p>

                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-sm-6">
                                    <div className="footer-widget footer-col-2 ml-30 mb-40">
                                        {/*<h4 className="footer-widget__title mb-30">Information</h4>*/}
                                        {/*<div className="footer-widget__links">*/}
                                        {/*    <ul>*/}
                                        {/*        <li><Link href="#">Custom Service</Link></li>*/}
                                        {/*        <li><Link href="#">FAQs</Link></li>*/}
                                        {/*        <li><Link href="/track">Ordering Tracking</Link></li>*/}
                                        {/*        <li><Link href="/contact">Contacts</Link></li>*/}
                                        {/*        <li><Link href="#">Events</Link></li>*/}
                                        {/*    </ul>*/}
                                        {/*</div>*/}
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-sm-6">
                                    <div className="footer-widget footer-col-3 mb-40">
                                        {/*<h4 className="footer-widget__title mb-30">My Account</h4>*/}
                                        {/*<div className="footer-widget__links">*/}
                                        {/*    <ul>*/}
                                        {/*        <li><Link href="#">Delivery Information</Link></li>*/}
                                        {/*        <li><Link href="#">Privacy Policy</Link></li>*/}
                                        {/*        <li><Link href="#">Discount</Link></li>*/}
                                        {/*        <li><Link href="#">Custom Service</Link></li>*/}
                                        {/*        <li><Link href="#">Terms  Condition</Link></li>*/}
                                        {/*    </ul>*/}
                                        {/*</div>*/}
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-4 col-sm-6">
                                    <div className="footer-widget footer-col-4 mb-40">
                                        <h4 className="footer-widget__title mb-30">Social Network</h4>
                                        <div className="footer-widget__links">
                                            <ul>
                                                <li><Link href="https://www.facebook.com/takecare.ltd"><i className="fab fa-facebook-f" />Facebook</Link></li>
                                                <li><Link href="https://www.linkedin.com/company/takecare-ltd/"><i className="fab fa-linkedin" />LinkedIn</Link></li>
                                                <li><Link href="https://www.instagram.com/takecare.ltd/"><i className="fab fa-instagram" />Instagram</Link></li>
                                                <li><Link href="https://m.me/101542532314132"><i className="fab fa-facebook-messenger" />Messenger</Link></li>
                                                <li><Link href="https://www.youtube.com/@takecareltd"><i className="fab fa-youtube" />Youtube</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-4">
                                    <div className="footer-widget footer-col-5 mb-40">
                                        <h4 className="footer-widget__title mb-30">Contact Us</h4>
                                        <p>To get a quote contact us!</p>
                                        <div className="footer-widget__newsletter">
                                            <Link href="/contact" passHref>
                                                <button className="footer-widget__fw-news-btn tpsecondary-btn">
                                                    Contact Us <i className="fal fa-long-arrow-right" />
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="footer-cta pb-20">
                            <div className="row justify-content-between align-items-center">
                                <div className="col-xl-6 col-lg-4 col-md-4 col-sm-6">
                                    <div className="footer-cta__contact">
                                        <div className="footer-cta__icon">
                                            <i className="far fa-phone" />
                                        </div>
                                        <div className="footer-cta__text">
                                            <a href="tel:+8801827370397">+8801827370397</a> {/*<span>Working 8:00 - 22:00</span>*/}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-6 col-lg-8 col-md-8 col-sm-6">
                                    {/*<div className="footer-cta__source">*/}
                                    {/*    <div className="footer-cta__source-content">*/}
                                    {/*        <h4 className="footer-cta__source-title">Download App on Mobile</h4>*/}
                                    {/*        <p>15% discount on your first purchase</p>*/}
                                    {/*    </div>*/}
                                    {/*    <div className="footer-cta__source-thumb">*/}
                                    {/*        <Link href="#"><img src="/assets/img/footer/f-google.jpg" alt="google" /></Link>*/}
                                    {/*        <Link href="#"><img src="/assets/img/footer/f-app.jpg" alt="app" /></Link>*/}
                                    {/*    </div>*/}
                                    {/*</div>*/}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-copyright footer-bg">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-6 col-lg-7 col-md-5 col-sm-12">
                                    <div className="footer-copyright__content">
                                        <span>Copyright {new Date().getFullYear()} <Link href="/">©Take Care Health Ltd.</Link>. All rights reserved. Developed by
                                            <Link href="https://takecare.ltd"> Take Care Health Ltd.</Link>.</span>
                                    </div>
                                </div>
                                {/*<div className="col-xl-6 col-lg-5 col-md-7 col-sm-12">*/}
                                {/*    <div className="footer-copyright__brand">*/}
                                {/*        <img src="/assets/img/footer/f-brand-icon-01.png" alt="footer-brand" />*/}
                                {/*    </div>*/}
                                {/*</div>*/}
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
}
