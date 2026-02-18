'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import '/public/assets/css/LongTermCategory.css'; // Ensure this path is correct

export default function LongTermCategory() {
    const [categories, setCategories] = useState([]);
    const router = useRouter(); // Router for navigation

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/categories-by-type?service_type=short`);
                const data = await response.json();
                setCategories(data.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <>
            <section className="category-area pt-60">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tpsection mb-40 text-center">
                                <h4 className="tpsection__title">
                                    Emergency <span>Care <img src="/assets/img/icon/title-shape-01.jpg" alt="" /></span>
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className="custom-row category-border pb-45">
                        {categories?.length > 0 ? (
                            categories.map((category, index) => (
                                <div
                                    key={index}
                                    className="tpcategory mb-40"
                                    onClick={() => router.push(`/categories/${category.id}`)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <div className="tpcategory__icon p-relative">
                                        <img
                                            src={`${process.env.NEXT_PUBLIC_API_URL}/${category?.service_image}`}
                                            alt={category.category_name}
                                            className="fn__svg"
                                            loading="lazy"
                                            style={{ height: '70px', width: '75px' }}
                                        />
                                    </div>
                                    <div className="tpcategory__content">
                                        <h5 className="tpcategory__title">
                                            <Link href={`/categories/${category.id}`} legacyBehavior>
                                                <a onClick={(e) => e.stopPropagation()}>{category.category_name}</a>
                                            </Link>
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
                                        <div className="bg-gray-300 h-4 w-3/4 mx-auto rounded-lg" />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
