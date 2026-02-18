'use client';
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css';

export default function HealthConditionCategory() {
    const [categories, setCategories] = useState([]);
    const [visibleCount, setVisibleCount] = useState(4);
    const scrollOffset = useRef(500); // Track scroll position

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/categories-by-type?service_type=long`);
                const data = await response.json();
                setCategories(data.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <section className="category-area pt-40">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="tpsection mb-40 text-center">
                            <h4 className="tpsection__title">
                                Long Term <span>Care <img src="/assets/img/icon/title-shape-01.jpg" alt="" /></span>
                            </h4>
                        </div>
                    </div>
                </div>
                <div className="custom-row category-border pb-15">
                    {categories?.length > 0 ? (
                        categories.slice(0, visibleCount).map((category, index) => (
                            <div
                                key={index}
                                className="tpcategory"
                                onClick={() => window.location.href = `/categories/${category.id}`}
                            >
                                <div className="tpcategory__icon">
                                    <img
                                        src={`${process.env.NEXT_PUBLIC_API_URL}/${category?.service_image}`}
                                        alt={category.category_name}
                                        loading="lazy"
                                    />
                                </div>
                                <div className="tpcategory__content">
                                    <h5 className="tpcategory__title">
                                        {category.category_name}
                                    </h5>
                                </div>
                            </div>
                        ))
                    ) : (
                        [...Array(5)].map((_, index) => (
                            <div key={index} className="tpcategory bg-gray-200 animate-pulse">
                                <div className="tpcategory__icon">
                                    <div className="bg-gray-300 rounded-full h-[70px] w-[70px]" />
                                </div>
                                <div className="tpcategory__content">
                                    <div className="bg-gray-300 h-4 w-3/4 mx-auto rounded-lg"></div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Show More / Show Less Buttons */}
                {categories.length > 4 && (
                    <div className="text-center">
                        {visibleCount < categories.length ? (
                            <button
                                className="btn-show"
                                onClick={() => {
                                    setVisibleCount((prev) => prev + 4);
                                    scrollOffset.current += 200; // Increase scroll position
                                    window.scrollTo({ top: scrollOffset.current, behavior: "smooth" });
                                }}
                            >
                                Show More
                            </button>
                        ) : (
                            <button
                                className="btn-show"
                                onClick={() => {
                                    setVisibleCount(4);
                                    scrollOffset.current = 500; // Reset scroll position
                                    window.scrollTo({ top: 500, behavior: "smooth" });
                                }}
                            >
                                Show Less
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
