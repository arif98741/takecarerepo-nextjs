'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css'; // Corrected path to the CSS file

export default function HealthConditionCategory() {
    const [categories, setCategories] = useState([]); // State to store categories

    // Fetch categories from the API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("https://api.takecare.ltd/api/v1/categories-by-type?service_type=long");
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
                                <h4 className="tpsection__title">Health Condition <span> Categories <img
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
                                            style={{ height: '50px', width: '70px' }}
                                        />
                                    </div>
                                    <div className="tpcategory__content">
                                        <h5 className="tpcategory__title">
                                            <Link target="_blank" href={`/categories/${category.id}`}>{category.category_name}</Link>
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
