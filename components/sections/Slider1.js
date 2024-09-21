'use client'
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
                <div className="container">
                    <div className="row justify-content-xl-end">
                        <div className="col-xl-9 col-xxl-7 col-lg-9">
                            <div className="tp-slider-area p-relative">
                                <div className="swiper-container slider-active">
                                    <Swiper {...swiperOptions}>
                                        {sliders.length > 0 ? (
                                            sliders.map((slider, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="tp-slide-item">
                                                        <div className="tp-slide-item__content">
                                                            <h4 className="tp-slide-item__sub-title">{slider.title}</h4>
                                                            <h3 className="tp-slide-item__title mb-25">
                                                                {slider.description}
                                                                {/*<i>*/}
                                                                {/*    <img src="/assets/img/icon/title-shape-02.jpg" alt=""/>*/}
                                                                {/*</i>*/}
                                                            </h3>
                                                            {/*<Link className="tp-slide-item__slide-btn tp-btn" href="/shop">*/}
                                                            {/*    Shop Now <i className="fal fa-long-arrow-right" />*/}
                                                            {/*</Link>*/}
                                                        </div>
                                                        <div className="tp-slide-item__img">
                                                            <img src={`https://api.takecare.ltd/${slider?.slider_image}`} alt="Slider Image"
                                                                 style={{ width: '750px', height: '400px', objectFit: 'cover' }} // Ensures 300x300 size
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
                                <div className="slider-pagination"/>
                            </div>
                        </div>
                        <div className="col-xl-3 col-xxl-3 col-lg-3">
                            <div className="row">
                                <div className="col-lg-12 col-md-6">
                                    <div className="tpslider-banner tp-slider-sm-banner mb-30">
                                        <Link href="/shop-details">
                                            <div className="tpslider-banner__img">
                                                <img src="/assets/img/slider/banner-slider-01.jpg" alt=""/>
                                                <div className="tpslider-banner__content">
                                                    <span className="tpslider-banner__sub-title">Hand made</span>
                                                    <h4 className="tpslider-banner__title">New Modern Stylist Crafts</h4>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                                <div className="col-lg-12 col-md-6">
                                    <div className="tpslider-banner">
                                        <Link href="/shop-details">
                                            <div className="tpslider-banner__img">
                                                <img src="/assets/img/slider/banner-slider-02.jpg" alt=""/>
                                                <div className="tpslider-banner__content">
                                                    <span className="tpslider-banner__sub-title">Popular</span>
                                                    <h4 className="tpslider-banner__title">Energy with our newest collection</h4>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
