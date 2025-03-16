'use client';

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
