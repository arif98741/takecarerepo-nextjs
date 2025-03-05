'use client';
<<<<<<< HEAD
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css';

export default function HealthConditionCategory() {
    const [categories, setCategories] = useState([]);
    const [visibleCount, setVisibleCount] = useState(4);
    const scrollOffset = useRef(500); // Track scroll position

=======
import { useEffect, useState } from "react";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css'; // Corrected path to the CSS file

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
    marginBottom: '15px',
};

const styles = {
    shimmerIcon: {
        width: '70px',
        height: '50px',
        ...shimmerAnimation,
    },
    shimmerTitle: {
        width: '100px',
        height: '20px',
        ...shimmerAnimation,
    },
};

export default function HealthConditionCategory() {
    const [categories, setCategories] = useState([]); // State to store categories

    // Fetch categories from the API
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("https://api.takecare.ltd/api/v1/categories-by-type?service_type=long");
                const data = await response.json();
<<<<<<< HEAD
                setCategories(data.data);
=======
                setCategories(data.data); // Set the fetched categories to the state
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
<<<<<<< HEAD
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
                                        src={`https://api.takecare.ltd/${category?.service_image}`}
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
=======
        <>
            <section className="category-area pt-40">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tpsection mb-40">
                                <h4 className="tpsection__title">Long Term <span> Care <img
                                    src="/assets/img/icon/title-shape-01.jpg" alt="" /></span></h4>
                            </div>
                        </div>
                    </div>
                    <div className="custom-row category-border pb-45">
                        {/* Dynamically render categories */}
                        {categories?.length > 0 ? (
                            categories.map((category, index) => (
                                <div key={index} className="tpcategory mb-40">
                                    <div className="tpcategory__icon p-relative">
                                        {/* Assuming category.image_url is the URL to the category's icon */}
                                        <img
                                            src={`https://api.takecare.ltd/${category?.service_image}`}
                                            alt={category.category_name}
                                            className="fn__svg"
                                            loading="lazy"
                                            style={{ height: '70px', width: '70px' }}
                                        />
                                    </div>
                                    <div className="tpcategory__content">
                                        <h5 className="tpcategory__title">
                                            <Link target="" href={`/categories/${category.id}`}>{category.category_name}</Link>
                                        </h5>
                                    </div>
                                </div>
                            ))
                        ) : (
                            // Shimmer loader displayed while categories are loading
                            <>
                                {[...Array(5)].map((_, index) => (
                                    <div key={index} className="tpcategory mb-40" style={shimmerStyle}>
                                        <div className="tpcategory__icon p-relative">
                                            <div style={styles.shimmerIcon} />
                                        </div>
                                        <div className="tpcategory__content">
                                            <div style={styles.shimmerTitle} />
                                        </div>
                                    </div>
                                ))}
                            </>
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
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
