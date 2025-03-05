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
}
