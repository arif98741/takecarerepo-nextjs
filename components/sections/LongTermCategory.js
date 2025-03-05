'use client';
import { useEffect, useState } from "react";
<<<<<<< HEAD
import { useRouter } from "next/navigation";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css'; // Ensure this path is correct

export default function LongTermCategory() {
    const [categories, setCategories] = useState([]);
    const router = useRouter(); // Router for navigation

=======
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

export default function LongTermCategory() {
    const [categories, setCategories] = useState([]); // State to store categories

    // Fetch categories from the API
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("https://api.takecare.ltd/api/v1/categories-by-type?service_type=short");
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
        <>
<<<<<<< HEAD
            <section className="category-area pt-60">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tpsection mb-40 text-center">
                                <h4 className="tpsection__title">
                                    Emergency <span>Care <img src="/assets/img/icon/title-shape-01.jpg" alt="" /></span>
                                </h4>
=======
            <section className="category-area pt-45">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tpsection mb-40">
                                <h4 className="tpsection__title">Emergency <span> Care <img
                                    src="/assets/img/icon/title-shape-01.jpg" alt="" /></span></h4>
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                            </div>
                        </div>
                    </div>
                    <div className="custom-row category-border pb-45">
<<<<<<< HEAD
                        {categories?.length > 0 ? (
                            categories.map((category, index) => (
                                <div
                                    key={index}
                                    className="tpcategory mb-40"
                                    onClick={() => router.push(`/categories/${category.id}`)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <div className="tpcategory__icon p-relative">
=======
                        {/* Dynamically render categories */}
                        {categories?.length > 0 ? (
                            categories.map((category, index) => (
                                <div key={index} className="tpcategory mb-40">
                                    <div className="tpcategory__icon p-relative">
                                        {/* Assuming category.image_url is the URL to the category's icon */}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                        <img
                                            src={`https://api.takecare.ltd/${category?.service_image}`}
                                            alt={category.category_name}
                                            className="fn__svg"
                                            loading="lazy"
                                            style={{ height: '70px', width: '75px' }}
                                        />
                                    </div>
                                    <div className="tpcategory__content">
                                        <h5 className="tpcategory__title">
<<<<<<< HEAD
                                            <Link href={`/categories/${category.id}`} legacyBehavior>
                                                <a onClick={(e) => e.stopPropagation()}>{category.category_name}</a>
=======
                                            <Link href={`/categories/${category.id}`} target="" rel="noopener noreferrer">
                                                {category.category_name}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                                            </Link>
                                        </h5>
                                    </div>
                                </div>
                            ))
                        ) : (
<<<<<<< HEAD
                            [...Array(5)].map((_, index) => (
                                <div key={index} className="tpcategory bg-gray-200 animate-pulse">
                                    <div className="tpcategory__icon">
                                        <div className="bg-gray-300 rounded-full h-[70px] w-[70px]" />
                                    </div>
                                    <div className="tpcategory__content">
                                        <div className="bg-gray-300 h-4 w-3/4 mx-auto rounded-lg" />
                                    </div>
                                </div>
                            ))
=======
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
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
                        )}
                    </div>
                </div>
            </section>
<<<<<<< HEAD
        </>
    );
}
=======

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
