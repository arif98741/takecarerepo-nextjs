'use client';
import { useState, useRef, useEffect } from 'react';
import React from 'react';
import '/public/assets/css/product1.css';

export default function Product1() {
    const [expertises, setExpertises] = useState([]);
    const [filteredExpertises, setFilteredExpertises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedExpertise, setSelectedExpertise] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollContainerRef = useRef(null);

    useEffect(() => {
        fetchExpertises();
    }, []);

    const fetchExpertises = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://api.takecare.ltd/api/v1/expertises');
            const data = await response.json();
            if (data.success) {
                const filtered = data.data.filter(expertise => expertise.users?.length > 0);
                setExpertises(filtered);
                setFilteredExpertises(filtered);
                if (filtered.length > 0) {
                    setSelectedExpertise(filtered[0].expertise_name);
                }
            }
        } catch (error) {
            console.error('Error fetching expertises:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        if (e.target.value === '') {
            setFilteredExpertises(expertises);
        } else {
            const filtered = expertises.map(exp => ({
                ...exp,
                users: exp.users.filter(user =>
                    user.full_name?.toLowerCase().includes(e.target.value.toLowerCase())
                )
            })).filter(exp => exp.users.length > 0);
            setFilteredExpertises(filtered);
        }
    };

    const handleOnClick = (index, expertiseName) => {
        setActiveIndex(index);
        setSelectedExpertise(expertiseName);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollLeft = 0;
        }
    };

    return (
        <section className="product-area pt-40">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 col-12">
                        <div className="tpsection mb-40">
                            <h4 className="tpsection__title">
                                Our <span> Professionals
                                    <img src="/assets/img/icon/title-shape-01.jpg" alt="" />
                                </span>
                            </h4>
                        </div>
                    </div>

                    <div className="col-md-6 col-12">
                        <div className="tpnavbar">
                            <nav>
                                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                                    {expertises.map((expertise, index) => (
                                        <React.Fragment key={expertise.id}>
                                            <button
                                                className={activeIndex === index ? 'nav-link active' : 'nav-link'}
                                                onClick={() => handleOnClick(index, expertise.expertise_name)}
                                                style={{
                                                    margin: '0',
                                                    padding: '5px 10px',
                                                    border: 'none',
                                                    outline: 'none',
                                                    background: 'transparent',
                                                    color: '#333',
                                                }}
                                            >
                                                {expertise.expertise_name}
                                            </button>
                                            {index < expertises.length - 1 && (
                                                <span style={{ padding: '10px', color: '#d41343' }}>|</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </nav>
                        </div>
                    </div>
                </div>
                <div className="col-md-12 col-12 mt-4">
                    <input
                        type="text"
                        placeholder="Search professionals..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="search-input"
                    />
                </div>
                <div className="tab-content" id="nav-tabContent">
                    {loading ? (
                        <div className={searchTerm ? '' : 'user-scroll-container'}>
                            {[...Array(4)].map((_, index) => (
                                <div key={index} className="user-card skeleton">
                                    <div className="skeleton-image"></div>
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        filteredExpertises.map((expertise) => (
                            <div
                                key={expertise.id}
                                className={selectedExpertise === expertise.expertise_name ? 'tab-pane fade show active' : 'tab-pane fade'}
                            >
                                <div className={searchTerm ? 'search-results-container' : 'user-scroll-container'} ref={scrollContainerRef}>
                                    {expertise.users.map(user => (
                                        <div className={searchTerm ? 'search-result-card' : 'scrolling-card'}>
                                            <div key={user.id} className="user-card" onClick={() => setSelectedUser(user)}>
                                                <img
                                                    src={user.profile_photo || '/assets/img/placeholder-user.jpg'}
                                                    alt={user.user_slug}
                                                    className="user-image"
                                                />
                                                <div className="user-info">
                                                    <h3 className="user-name">{user.full_name}</h3>
                                                    <p className="user-speciality">{expertise.expertise_name}</p>
                                                    <p className="user-speciality">{user.specialities}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {selectedUser && (
                <div className="user-modal" onClick={() => setSelectedUser(null)}>
                    <div className="user-modal-content" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedUser.profile_photo} alt={selectedUser.name} className="user-image" />
                        <h2 className="user-modal-title">{selectedUser.full_name}</h2>
                        <p className="user-modal-subtitle">Speciality: {selectedUser.specialities}</p>
                        <button className="user-modal-close" onClick={() => setSelectedUser(null)}>Close</button>
                    </div>
                </div>
            )}
        </section>
    );
}