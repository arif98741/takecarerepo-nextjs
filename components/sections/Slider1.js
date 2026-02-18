'use client';
import { useEffect, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";

// Swiper options
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 2500,
    },
    navigation: {
        nextEl: '.h1n',
        prevEl: '.h1p',
    },
    pagination: {
        el: '.slider-pagination',
        clickable: true,
    },
};

const shimmerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
};

const shimmerAnimation = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
    marginBottom: '15px',
};

const styles = {
    shimmerTitle: {
        width: '60%',
        height: '20px',
        marginTop: '20px',
        ...shimmerAnimation,
    },
    shimmerDescription: {
        width: '80%',
        height: '15px',
        ...shimmerAnimation,
    },
    shimmerImage: {
        width: '100%',
        height: '200px',
        marginTop: '20px',
        ...shimmerAnimation,
    },
};

export default function Slider1() {
    const [sliders, setSliders] = useState([]); // State to hold API data

    // Fetch data from API
    useEffect(() => {
        const fetchSliders = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/app-sliders`);
                const data = await response.json();
                setSliders(data.data); // Assuming the API returns an array of sliders
            } catch (error) {
                console.error("Error fetching sliders:", error);
            }
        };

        fetchSliders();
    }, []);

    return (
        <>
            <section className="slider-area pb-25">
                <div className="container-fluid"> {/* Full-width container */}
                    <div className="row justify-content-center"> {/* Center the row */}
                        {/* Slider section - take 75% of the width */}
                        <div className="col-xl-9 col-xxl-9 col-lg-9">
                            <div className="tp-slider-area p-relative">
                                <div className="swiper-container slider-active">
                                    <Swiper {...swiperOptions}>
                                        {sliders?.length > 0 ? (
                                            sliders.map((slider, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="tp-slide-item">
                                                        <div className="tp-slide-item__content">
                                                            <h4 className="tp-slide-item__sub-title">{slider.title}</h4>
                                                            <h3 className="tp-slide-item__title mb-25">
                                                                {slider.description}
                                                            </h3>
                                                        </div>
                                                        <div className="tp-slide-item__img">
                                                            <img
                                                                src={`${process.env.NEXT_PUBLIC_API_URL}/${slider?.slider_image}`}
                                                                alt="Slider Image"
                                                                style={{
                                                                    width: '100%',
                                                                    height: 'auto',
                                                                    objectFit: 'cover'
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            ))
                                        ) : (
                                            <SwiperSlide>
                                                <div style={shimmerStyle}>
                                                    <div style={styles.shimmerTitle} />
                                                    <div style={styles.shimmerDescription} />
                                                    <div style={styles.shimmerImage} />
                                                </div>
                                            </SwiperSlide>
                                        )}
                                    </Swiper>
                                </div>
                                <div className="slider-pagination" />
                            </div>
                        </div>
                    </div>
                </div>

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
            </section>
        </>
    );
}