'use client';
import { useState, useEffect } from 'react';
import FilterShopBox2 from '../shop/FilterShopBox2';
import React from 'react';

const shimmerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px',
};

const shimmerAnimation = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
};

const styles = {
    shimmerIcon: {
        width: '45px',
        height: '40px',
        ...shimmerAnimation,
    },
    shimmerTitle: {
        width: '100px',
        height: '20px',
        ...shimmerAnimation,
    },
};

export default function Product1() {
    const [expertises, setExpertises] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0); // Default to the first tab
    const [loading, setLoading] = useState(true); // State to manage loading

    const fetchExpertises = async () => {
        setLoading(true); // Set loading state to true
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
        } finally {
            setLoading(false); // Set loading state to false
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
                        {loading ? (
                            // Shimmer loader displayed while expertises are loading
                            <>
                                {[...Array(3)].map((_, index) => (
                                    <div key={index} className="row row-cols-xxl-5 row-cols-xl-4 row-cols-lg-5 row-cols-md-2 row-cols-sm-2 row-cols-1 mb-40">
                                        <div style={shimmerStyle}>
                                            <div style={styles.shimmerIcon} />
                                            <div style={styles.shimmerTitle} />
                                        </div>
                                    </div>
                                ))}
                            </>
                        ) : (
                            expertises.map((expertise, index) => (
                                <div
                                    key={expertise.id}
                                    className={activeIndex === index ? 'tab-pane fade show active' : 'tab-pane fade'}
                                    id={`nav-${expertise.id}`}
                                    role="tabpanel"
                                >
                                    <div className="row row-cols-xxl-5 row-cols-xl-4 row-cols-lg-5 row-cols-md-2 row-cols-sm-2 row-cols-1">
                                        <FilterShopBox2 users={expertise.users}/>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* CSS for shimmer effect */}
            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        background-position: 200% 0;
                    }
                    100% {
                        background-position: 0 0;
                    }
                }
            `}</style>
        </>
    );
}