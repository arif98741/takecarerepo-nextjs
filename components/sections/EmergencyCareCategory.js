'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css'; // Corrected path to the CSS file

export default function EmergencyCareCategory() {
    const [categories, setCategories] = useState([]); // State to store categories

    // Fetch categories from the API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("https://api.takecare.ltd/api/v1/categories-by-type?service_type=short");
                const data = await response.json();
                setCategories(data.data); // Set the fetched categories to the state
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <>
            <section className="category-area pt-70">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tpsection mb-40">
                                <h4 className="tpsection__title">Long Term <span> Categories <img
                                    src="/assets/img/icon/title-shape-01.jpg" alt=""/></span></h4>
                            </div>
                        </div>
                    </div>
                    <div className="custom-row category-border pb-45">
                        {/* Dynamically render categories */}
                        {categories.length > 0 ? (
                            categories.map((category, index) => (
                                <div key={index} className="tpcategory mb-40">
                                    <div className="tpcategory__icon p-relative">
                                        {/* Assuming category.image_url is the URL to the category's icon */}
                                        <img
                                            src={`https://api.takecare.ltd/${category?.service_image}`}
                                            alt={category.category_name}
                                            className="fn__svg"
                                            style={{ height: '40px', width: '60px' }}
                                        />
                                    </div>
                                    <div className="tpcategory__content">
                                        <h5 className="tpcategory__title">
                                            <Link href={`/categories/${category.id}`} target="_blank" rel="noopener noreferrer">
                                                {category.category_name}
                                            </Link>
                                        </h5>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>Loading categories...</p>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
