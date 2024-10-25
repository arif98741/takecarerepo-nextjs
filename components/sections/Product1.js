'use client'
import { useState, useEffect } from 'react';
import FilterShopBox2 from '../shop/FilterShopBox2';
import React from 'react';

export default function Product1() {
    const [expertises, setExpertises] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0); // Default to the first tab

    const fetchExpertises = async () => {
        try {
            const response = await fetch('https://api.takecare.ltd/api/v1/expertises');
            const data = await response.json();
            if (data.success) {
                // Filter out expertises with no users
                const filteredExpertises = data.data.filter(expertise => expertise.users?.length > 0);
                setExpertises(filteredExpertises);
            }
        } catch (error) {
            console.error('Error fetching expertises:', error);
        }
    };

    useEffect(() => {
        fetchExpertises();
    }, []);

    const handleOnClick = (index) => {
        setActiveIndex(index);
    };

    return (
        <>
            <section className="product-area pt-95 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 col-12">
                            <div className="tpsection mb-40">
                                <h4 className="tpsection__title">Our <span> Professionals <img
                                    src="/assets/img/icon/title-shape-01.jpg" alt=""/></span></h4>
                            </div>
                        </div>

                        <div className="col-md-6 col-12">
                            <div className="tpnavbar">
                                <nav>
                                    <div className="nav nav-tabs" id="nav-tab" role="tablist"
                                         style={{display: 'flex', gap: '0'}}>
                                        {expertises.map((expertise, index) => (
                                            <React.Fragment key={expertise.id}>
                                                <button
                                                    className={activeIndex === index ? 'nav-link active' : 'nav-link'}
                                                    onClick={() => handleOnClick(index)}
                                                    style={{
                                                        margin: '0',
                                                        padding: '5px 10px',
                                                        border: 'none',
                                                        outline: 'none',
                                                        background: 'transparent',
                                                        color: '#333',  // Optional: Customize button text color
                                                    }}
                                                >
                                                    {expertise.expertise_name}
                                                </button>
                                                {index < expertises.length - 1 && (
                                                    <span style={{padding: '10px', color: '#d41343'}}>|</span>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                    <div className="tab-content" id="nav-tabContent">
                        {expertises.map((expertise, index) => (
                            <div
                                key={expertise.id}
                                className={activeIndex === index ? 'tab-pane fade show active' : 'tab-pane fade'}
                                id={`nav-${expertise.id}`}
                                role="tabpanel"
                            >
                                <div
                                    className="row row-cols-xxl-5 row-cols-xl-4 row-cols-lg-5 row-cols-md-2 row-cols-sm-2 row-cols-1">
                                    <FilterShopBox2 users={expertise.users}/>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
