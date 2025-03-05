'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { useState, useEffect } from "react"
import "swiper/css"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 3,
    spaceBetween: 30,
    autoplay: {
        delay: 3000,
    },
    breakpoints: {
        1400: { slidesPerView: 3 },
        1200: { slidesPerView: 3 },
        992: { slidesPerView: 3 },
        768: { slidesPerView: 2 },
        576: { slidesPerView: 1 },
        0: { slidesPerView: 1 },
    },
    navigation: {
        nextEl: '.tptestiarrow__nxt',
        prevEl: '.tptestiarrow__prv',
    },
}

export default function Testimonial1() {
    const [testimonials, setTestimonials] = useState([])

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const response = await fetch("https://api.takecare.ltd/api/v1/testimonials")
                const result = await response.json()

                if (result.success && Array.isArray(result.data)) {
                    setTestimonials(result.data)
                } else {
                    console.error("Unexpected data format:", result)
                    setTestimonials([])
                }
            } catch (error) {
                console.error("Error fetching testimonials:", error)
                setTestimonials([])
            }
        }
        fetchTestimonials()
    }, [])

    return (
        <section className="testimonial-area pt-65 pb-50">
            <div className="container">
                <div className="row">
<<<<<<< HEAD
                    <div className="tpsection mb-30 text-center">
                        <h4 className="tpsection__title">User <span> Feedbacks <img
                            src="/assets/img/icon/title-shape-01.jpg" alt="" /></span></h4>
=======
                    <div className="col-lg-6 col-md-6">
                        <div className="tpsection mb-35">
                            <h4 className="tpsection__title">User Feedbacks</h4>
                        </div>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="tptestiarrow d-flex align-items-center justify-content-end">
                            <div className="tptestiarrow__prv"><i className="far fa-long-arrow-left" />Prev</div>
                            <div className="tptestiarrow__nxt">Next<i className="far fa-long-arrow-right" /></div>
                        </div>
                    </div>
                </div>
                <div className="swiper-container testi-active">
                    <Swiper {...swiperOptions}>
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id}>
                                <div className="tptesti text-center" style={{ height: '300px', padding: '20px' }}>
                                    <div className="tptesti__content pb-5">
                                        <p>{testimonial.description}</p>
                                    </div>
                                    <div className="tptesti__avata d-flex align-items-center justify-content-center">
                                        <div className="tptesti__avata-content text-start">
                                            <h5 className="tptesti__avata-content-title">{testimonial.given_by}</h5>
                                            <p>{testimonial.short_text}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}