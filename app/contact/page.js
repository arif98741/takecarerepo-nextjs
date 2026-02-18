"use client"
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useState } from "react";
import {toast} from "react-toastify";


export default function Contact() {
    // State to handle form fields
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        number: '',
        subject: '',
        message: ''
    });

    // State to handle submission status
    const [loading, setLoading] = useState(false);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle form submission with fetch
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Set loading state to true on submit

        try {
            const response = await fetch(`https://cors-proxy.fringe.zone/${process.env.NEXT_PUBLIC_API_URL}/api/v1/contacts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to submit form");
            }

            const result = await response.json();
            console.log(result); // Handle the response (e.g., success message)
            toast.success("Message successfully sent.", {
                autoClose: 5000, // Increase the time to 5 seconds
            });
            // Clear the form after successful submission
            setFormData({
                name: '',
                email: '',
                number: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            setFormData({
                name: '',
                email: '',
                number: '',
                subject: '',
                message: ''
            });
            alert("Failed to send the message. Please try again.");
        }

        setLoading(false); // Set loading state back to false after API call
    };

    return (
        <>
            <Layout headerStyle={3} footerStyle={1}>
                <div>
                    <section className="contact-area pt-80 pb-80">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4 col-12">
                                    <div className="tpcontact__right mb-40">
                                        <div className="tpcontact__shop mb-30">
                                            <h4 className="tpshop__title mb-25">Get In Touch</h4>
                                            <div className="tpshop__info">
                                                <ul>
                                                    <li><i className="fal fa-map-marker-alt" /> <Link href="#">Head Office: House 22, Road 113A,
                                                        Gulshan-2, Dhaka-1212, Bangladesh</Link></li>
                                                    <li>
                                                        <i className="fal fa-phone" />
                                                        <a href="tel:+8801827370397">+8801827370397</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="tpcontact__support">
                                            <Link target="_blank" href="https://maps.app.goo.gl/6uask89usw4kynxu9">Get Direction <i className="fal fa-map-marker-alt" /></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-12">
                                    <div className="tpcontact__form">
                                        <div className="tpcontact__info mb-35">
                                            <h4 className="tpcontact__title">Contact us today</h4>
                                        </div>
                                        <form onSubmit={handleSubmit}>
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="tpcontact__input mb-20">
                                                        <input name="name" type="text" placeholder="Full name" value={formData.name} onChange={handleChange} required />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="tpcontact__input mb-20">
                                                        <input name="email" type="email" placeholder="Email address" value={formData.email} onChange={handleChange} required />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="tpcontact__input mb-20">
                                                        <input name="number" type="text" placeholder="Phone number" value={formData.number} onChange={handleChange} required />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="tpcontact__input mb-20">
                                                        <input name="subject" type="text" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
                                                    </div>
                                                </div>
                                                <div className="col-lg-12">
                                                    <div className="tpcontact__input mb-30">
                                                        <textarea name="message" placeholder="Enter message" value={formData.message} onChange={handleChange} required />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="tpcontact__submit">
                                                <button className="tp-btn tp-color-btn tp-wish-cart" type="submit" disabled={loading}>
                                                    {loading ? 'Submitting...' : 'Submit'} <i className="fal fa-long-arrow-right" />
                                                </button>
                                            </div>
                                        </form>
                                        <p className="ajax-response mt-30" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="map-area">
                        <div className="tpshop__location-map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7301.693772132283!2d90.4198086!3d23.7884661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a255ad5925%3A0x583c3ea7f0b413a3!2sHouse%2022%2C%202%20Rd%20No%20113%2FA%2C%20Dhaka%201212%2C%20Bangladesh!5e0!3m2!1sen!2sca!4v1737008465706!5m2!1sen!2sca"
                                width="600"
                                height="450"
                                style={{border: '0'}}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </div>
            </Layout>
        </>
    );
}