'use client';
<<<<<<< HEAD

import { useState, useRef, useEffect } from 'react';
import Layout from "@/components/layout/Layout";
import SignupModal from "@/components/sign-up/SignupModal";

export default function Signup() {
    const [isModalOpen, setIsModalOpen] = useState(true); // Modal is open by default

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            {isModalOpen && <SignupModal />}
        </div>
    );
}
=======
import { useState, useRef } from 'react';
import Layout from "@/components/layout/Layout";
import Link from "next/link";

export default function Signup() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        mobile: '880',
        role: '',
        otp: ['', '', '', '', '', ''],
        name: '',
        gender: '',
        age: '',
        password: '',
        confirmPassword: '',
        profilePicture: null
    });

    const otpRefs = useRef([]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'profilePicture') {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleOTPChange = (index, value) => {
        if (/^\d?$/.test(value)) {
            const newOTP = [...formData.otp];
            newOTP[index] = value;
            setFormData(prev => ({ ...prev, otp: newOTP }));

            // Move focus to the next OTP input if the value is valid
            if (value && otpRefs.current[index + 1]) {
                otpRefs.current[index + 1].focus();
            }
        }
    };

    const handleSubmitMobile = (e) => {
        e.preventDefault();
        setStep(2); // Proceed to OTP verification
    };

    const handleSubmitOTP = (e) => {
        e.preventDefault();
        setStep(3); // Proceed to full signup form
    };

    const handleSubmitSignup = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    const handleMobileChange = (e) => {
        const { value } = e.target;
        // Restricting the length to 13 characters (+880 + 10 digits)
        if (value.length <= 13) {
            setFormData(prev => ({ ...prev, mobile: value }));
        }
    };

    return (
        <Layout headerStyle={3} footerStyle={1} breadcrumbTitle="Sign Up">
            <div className="container d-flex justify-content-center align-items-center">
                <div className="card p-4 shadow-lg" style={{ maxWidth: '400px', width: '100%' }}>
                    {step === 1 && (
                        <form onSubmit={handleSubmitMobile}>
                            <h2 className="text-center" style={{ color: '#363981' }}>Enter Mobile & Role</h2>
                            <div className="mb-3">
                                <label className="form-label">Mobile Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleMobileChange}
                                    required
                                    placeholder="Enter your mobile number"
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Role</label>
                                <select className="form-control" name="role" value={formData.role} onChange={handleChange} required>
                                    <option value="">Select Role</option>
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <button type="submit" className="btn w-100" style={{ background: '#363981', color: '#fff' }}>Send OTP</button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmitOTP}>
                            <h2 className="text-center" style={{ color: '#363981' }}>Verify OTP</h2>
                            <div className="d-flex justify-content-between mb-3">
                                {formData.otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        className="form-control text-center"
                                        style={{ width: '40px' }}
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleOTPChange(index, e.target.value)}
                                        ref={(el) => otpRefs.current[index] = el}
                                    />
                                ))}
                            </div>
                            <button type="submit" className="btn w-100" style={{ background: '#363981', color: '#fff' }}>Verify OTP</button>
                        </form>
                    )}

                    {step === 3 && (
                        <form onSubmit={handleSubmitSignup}>
                            <h2 className="text-center" style={{ color: '#363981' }}>Create an Account</h2>
                            <div className="mb-3">
                                <label className="form-label">Profile Picture</label>
                                <input type="file" className="form-control" name="profilePicture" onChange={handleChange} accept="image/*" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Name</label>
                                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Gender</label>
                                <select className="form-control" name="gender" value={formData.gender} onChange={handleChange} required>
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Age</label>
                                <input type="number" className="form-control" name="age" value={formData.age} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input type="password" className="form-control" name="password" value={formData.password} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input type="password" className="form-control" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                            </div>
                            <button type="submit" className="btn w-100" style={{ background: '#363981', color: '#fff' }}>Sign Up</button>
                        </form>
                    )}

                    <div className="mt-3 text-center">
                        <p>Already have an account? <Link href="/login">Login here</Link></p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
