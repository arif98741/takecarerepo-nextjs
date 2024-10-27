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

export default function Slider1() {
    const [sliders, setSliders] = useState([]); // State to hold API data

    // Fetch data from API
    useEffect(() => {
        const fetchSliders = async () => {
            try {
                const response = await fetch('https://api.takecare.ltd/api/v1/app-sliders');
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
                                                                src={`https://api.takecare.ltd/${slider?.slider_image}`}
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
                                                <p>Loading sliders...</p>
                                            </SwiperSlide>
                                        )}
                                    </Swiper>
                                </div>
                                <div className="slider-pagination" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}