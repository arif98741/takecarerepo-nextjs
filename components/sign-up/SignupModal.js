'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import "/public/assets/css/signup.css";
import Link from "next/link";

export default function SignupModal() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [timeLeft, setTimeLeft] = useState(60);
    const [preview, setPreview] = useState(null);
    const [formData, setFormData] = useState({
        mobile: '880',
        otp: ['', '', '', '', '', ''],
        profilePicture: null,
        name: '',
        dob: '',
        gender: '',
        profession: '',
        title: '',
        password: '',
        confirmPassword: ''
    });

    const otpRefs = useRef([]);
    const fileInputRef = useRef(null);
    const intervalRef = useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                setFormData(prev => ({
                    ...prev,
                    profilePicture: file
                }));
            };
            reader.readAsDataURL(file);
        } else {
            toast.error("Please upload a valid image file");
        }
    };

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    // Cleanup interval on component unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    // Start timer when step changes to 2
    useEffect(() => {
        if (step === 2) {
            startTimer();
        }
    }, [step]);

    const startTimer = () => {
        // Clear any existing interval
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        // Start new interval
        intervalRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleResendOTP = () => {
        setTimeLeft(60);
        startTimer(); // Restart the timer
        toast.info('OTP has been resent!');
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleOTPChange = (index, value) => {
        if (/^\d?$/.test(value)) {
            const newOTP = [...formData.otp];
            newOTP[index] = value;
            setFormData(prev => ({ ...prev, otp: newOTP }));

            if (value && otpRefs.current[index + 1]) {
                otpRefs.current[index + 1].focus();
            }
        }
    };

    const validateMobile = () => /^880(13|14|15|16|17|18|19)\d{8}$/.test(formData.mobile);
    const validateOTP = () => formData.otp.every(digit => digit !== '');
    const validateProfile = () => formData.name && formData.dob && formData.gender;
    const validateProfession = () => formData.profession && formData.title;
    const validatePasswords = () => formData.password === formData.confirmPassword;

    const handleNext = () => {
        if (step === 1 && !validateMobile()) {
            toast.error("Please enter a valid mobile number.");
            return;
        }
        if (step === 2 && !validateOTP()) {
            toast.error("Please enter all OTP digits.");
            return;
        }
        if (step === 3 && !validateProfile()) {
            toast.error("Please fill in all profile fields.");
            return;
        }
        if (step === 4 && !validateProfession()) {
            toast.error("Please select profession and title.");
            return;
        }
        if (step === 5 && !validatePasswords()) {
            toast.error("Passwords do not match.");
            return;
        }
        setStep(prev => prev + 1);
    };

    const handleExit = () => router.push('/');

    const handleSubmit = () => {
        if (!validatePasswords()) {
            toast.error("Passwords did not match.");
            return;
        }
        else if (!formData.password && !formData.confirmPassword) {
            toast.error("Passwords Can not be Empty!");
            return;
        }
        else if (formData.password.length <= 5 && formData.confirmPassword.length <= 5) {
            toast.error("Password must be at least 6 character long!");
            return;
        }
        else {
            toast.success("Signup Successful");
            router.push('/sign-in');
        }
    };

    return (
        <div className="modal-container">
            <div className="modal-content">
                <button className="exit-button" onClick={handleExit}>X</button>
                <Link href="#">
                    <img src="/assets/img/logo/logo.png" alt="logo" className="footer-logo" />
                </Link>
                <h2 className="text-center title">Join Our Team</h2>

                {step === 1 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                        <input
                            type="text"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            placeholder="Mobile Number"
                        />
                        <button type="submit" className="prm-btn">Send OTP</button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                        <div className="otp-container">
                            {formData.otp.map((digit, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleOTPChange(index, e.target.value)}
                                    ref={(el) => otpRefs.current[index] = el}
                                />
                            ))}
                        </div>
                        <div className="timer">
                            {timeLeft > 0
                                ? `Time remaining: ${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`
                                : 'Time expired!'}
                        </div>
                        {timeLeft === 0 && (
                            <button type="button" className="resend-btn" onClick={handleResendOTP}>
                                Resend OTP
                            </button>
                        )}
                        <button type="submit" className="prm-btn">Verify OTP</button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                        <div className="file-input-wrapper">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                ref={fileInputRef}
                                id="profileUpload"
                                className="hidden-input"
                            />
                            {preview ? (
                                <div className="image-preview" onClick={() => fileInputRef.current.click()}>
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="preview-image"
                                    />
                                    <div className="edit-overlay">Click to change</div>
                                </div>
                            ) : (
                                <label
                                    htmlFor="profileUpload"
                                    className="file-input-label"
                                >
                                    Upload Profile Picture
                                    <span className="upload-instruction">(Square image recommended)</span>
                                </label>
                            )}
                        </div>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                        />
                        <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            placeholder="Date of Birth"
                        />
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                            <button type="submit" className="prm-btn">Next</button>
                    </form>
                )}

                {step === 4 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                        <select name="profession" value={formData.profession} onChange={handleChange}>
                            <option value="">Profession</option>
                            <option value="doctor">Doctor</option>
                            <option value="engineer">Engineer</option>
                            <option value="teacher">Teacher</option>
                        </select>

                        <select name="title" value={formData.title} onChange={handleChange}>
                            <option value="">Title</option>
                            <option value="junior">Junior</option>
                            <option value="senior">Senior</option>
                        </select>

                        <div className="button-group">
                            <button type="button" className="pev-btn" onClick={() => setStep(3)}>Previous</button>
                            <button type="submit" className="prm-btn">Next</button>
                        </div>
                    </form>
                )}

                {step === 5 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create Password (minimum 6 character long)"
                        />
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm Password"
                        />
                        <button type="submit" className="prm-btn">Complete Signup</button>
                    </form>
                )}
            </div>
            <ToastContainer closeButton={false} />
        </div>
    );
}