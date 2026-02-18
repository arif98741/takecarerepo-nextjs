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

    useEffect(() => {
        if (filteredExpertises.length > 0) {
            const expertiseExists = filteredExpertises.some(e => e.expertise_name === selectedExpertise);
            if (!expertiseExists) {
                setSelectedExpertise(filteredExpertises[0]?.expertise_name || '');
                setActiveIndex(0);
            }
        }
    }, [filteredExpertises]);

    const fetchExpertises = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/expertises`);
            const data = await response.json();
            if (data.success) {
                const filtered = data.data.filter(expertise => expertise.users?.length > 0);
                setExpertises(filtered);
                setFilteredExpertises(filtered);
                setSelectedExpertise(filtered[0]?.expertise_name || '');
            }
        } catch (error) {
            console.error('Error fetching expertises:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        const filtered = expertises.map(exp => ({
            ...exp,
            users: exp.users.filter(user =>
                user.full_name?.toLowerCase().includes(value.toLowerCase())
            )
        })).filter(exp => exp.users.length > 0);
        setFilteredExpertises(filtered);
    };

    const clearSearch = () => {
        setSearchTerm('');
        setFilteredExpertises(expertises);
    };

    const handleTabClick = (index, expertiseName) => {
        setActiveIndex(index);
        setSelectedExpertise(expertiseName);
        scrollContainerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    };

    return (
        <section className="product-area pt-40">
            <div className="container">
                {/* Header and Tabs */}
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
                                    {loading ? (
                                        [...Array(4)].map((_, i) => (
                                            <div key={i} className="skeleton-tab" />
                                        ))
                                    ) : filteredExpertises.map((expertise, index) => (
                                        <React.Fragment key={expertise.id}>
                                            <button
                                                className={`nav-link ${activeIndex === index ? 'active' : ''}`}
                                                onClick={() => handleTabClick(index, expertise.expertise_name)}
                                            >
                                                {expertise.expertise_name}
                                            </button>
                                            {index < filteredExpertises.length - 1 && (
                                                <span className="tab-separator">|</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Search Input */}
                <div className="col-md-12 col-12 position-relative">
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search professionals..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button className="search-clear mt-30" onClick={clearSearch}>
                                x
                            </button>
                        )}
                    </div>
                </div>

                {/* Content Area */}
                <div className="tab-content" id="nav-tabContent">
                    {loading ? (
                        <div className={searchTerm ? '' : 'user-scroll-container'}>
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="user-card skeleton">
                                    <div className="skeleton-image" />
                                    <div className="skeleton-line" />
                                    <div className="skeleton-line" />
                                    <div className="skeleton-line" />
                                </div>
                            ))}
                        </div>
                    ) : filteredExpertises.length === 0 ? (
                        <div className="no-results-message">
                            No professionals found matching your search.
                        </div>
                    ) : (
                        filteredExpertises.map((expertise) => (
                            <div
                                key={expertise.id}
                                className={`tab-pane fade ${selectedExpertise === expertise.expertise_name ? 'show active' : ''}`}
                            >
                                <div className={`${searchTerm ? 'search-results-container' : 'user-scroll-container'}`}
                                    ref={scrollContainerRef}
                                >
                                    {expertise.users.map(user => (
                                        <div key={user.id} className="user-card" onClick={() => setSelectedUser(user)}>
                                            <img
                                                src={user.profile_photo || '/assets/img/placeholder-user.jpg'}
                                                alt={user.user_slug}
                                                className="user-image"
                                            />
                                            <div className="user-info">
                                                <h3 className="user-name">{user.full_name}</h3>
                                                <p className="user-speciality">{expertise.expertise_name}</p>
                                                <p className="user-qualification">{user.academic_qualification}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* User Modal */}
            {selectedUser && (
                <div className="user-modal" onClick={() => setSelectedUser(null)}>
                    <div className="user-modal-content" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={selectedUser.profile_photo || '/assets/img/placeholder-user.jpg'}
                            alt={selectedUser.full_name}
                            className="user-image"
                        />
                        <h2 className="user-modal-title">{selectedUser.full_name}</h2>
                        <p className="user-modal-subtitle">Speciality: {selectedExpertise}</p>
                        <p className="user-modal-subtitle">Qualification: {selectedUser.academic_qualification}</p>
                        <button className="user-modal-close" onClick={() => setSelectedUser(null)}>Close</button>
                    </div>
                </div>
            )}
        </section>
    );
}