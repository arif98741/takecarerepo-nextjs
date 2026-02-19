'use client'
export const runtime = 'edge'
import Layout from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { addCart, removeCart } from "@/features/shopSlice";
import { useDispatch } from "react-redux";

export default function ShopByCategory({ params }) {
    const [activeIndex, setActiveIndex] = useState(2);
    const [categoryData, setCategoryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addedItems, setAddedItems] = useState(new Set());
    const [isAdding, setIsAdding] = useState(false);

    const { id } = params;
    const dispatch = useDispatch();

    const addToCart = async (serviceId) => {
        setIsAdding(true);
        const item = categoryData?.services?.find((item) => item.id === serviceId);

        if (item && (item.service_type === "long" || item.service_type === "short")) {
            const storedServiceType = localStorage.getItem("service_type");
            const storedCategoryId = localStorage.getItem("category_id");

            if (!storedCategoryId || storedCategoryId === id) {
                if (!storedServiceType || storedServiceType === item.service_type) {
                    dispatch(addCart({ product: item }));
                    setAddedItems((prev) => new Set(prev).add(serviceId));

                    if (!storedServiceType) {
                        localStorage.setItem("service_type", item.service_type);
                    }
                    if (!storedCategoryId) {
                        localStorage.setItem("category_id", id);
                    }
                } else {
                    const confirmClear = window.confirm(
                        `Your cart contains items with a different service type (${storedServiceType}). Would you like to clear the cart and add this item instead?`
                    );

                    if (confirmClear) {
                        dispatch(removeCart());
                        setAddedItems(new Set());
                        localStorage.setItem("service_type", item.service_type);
                        localStorage.setItem("category_id", id);
                        dispatch(addCart({ product: item }));
                        setAddedItems((prev) => new Set(prev).add(serviceId));
                    }
                }
            } else {
                const confirmClear = window.confirm(
                    `You were trying to add an item from a different category. Would you like to switch to the new category?`
                );

                if (confirmClear) {
                    dispatch(removeCart());
                    setAddedItems(new Set());
                    localStorage.setItem("service_type", item.service_type);
                    localStorage.setItem("category_id", id);
                    dispatch(addCart({ product: item }));
                    setAddedItems((prev) => new Set(prev).add(serviceId));
                }
            }
        }

        setIsAdding(false);
    };

    const handleOnClick = (index) => {
        setActiveIndex(index);
    };

    useEffect(() => {
        if (id) {
            fetchCategoryData(id);
        }
    }, [id]);

    const fetchCategoryData = async (categoryId) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/categories/${categoryId}`);
            const result = await response.json();

            if (result.success) {
                setCategoryData(result.data);

                // Dynamically update the document title
                document.title = 'Take Care - Healthcare at Door Step';

                // Dynamically add or update the favicon
                const favicon = document.querySelector("link[rel='icon']") || document.createElement("link");
                favicon.rel = "icon";
                favicon.href = "/assets/img/logo/favicon.png"; // Update this path if necessary
                document.head.appendChild(favicon);
            } else {
                setError('Failed to fetch category data');
            }
        } catch (err) {
            setError('Error fetching data from the API');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <ShimmerLoader />;

    if (error) return <div>{error}</div>;

    return (
        <Layout headerStyle={3} footerStyle={1} breadcrumbTitle={categoryData?.category_name}>
            <div className="product-area pt-70 pb-20">
                <div className="container">
                    <div className="row">
                        {categoryData?.services?.length > 0 ? (
                            categoryData.services.map(service => (
                                <div
                                    key={service.id}
                                    className="col-6 col-md-4 col-lg-3 mb-3"
                                    style={{ display: 'flex', justifyContent: 'center' }} // Center align for consistency
                                >
                                    <div className="card" style={{
                                        maxWidth: '250px',
                                        height: '350px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        position: 'relative'
                                    }}>
                                        <img
                                            src={`${process.env.NEXT_PUBLIC_API_URL}/${service.service_image_thumbnail}`}
                                            className="card-img-top"
                                            alt={service.service_name}
                                            loading="lazy" // Lazy load added here
                                            style={{
                                                width: '100%',
                                                maxHeight: '150px',
                                                objectFit: 'contain'
                                            }}
                                        />
                                        <div className="card-body" style={{ padding: '10px', flexGrow: '1' }}>
                                            <h6 className="card-title" style={{
                                                fontSize: '14px',
                                                textAlign: 'center'
                                            }}>
                                                {service.service_name}
                                            </h6>
                                            <p className="card-text" style={{
                                                fontSize: '12px',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                display: '-webkit-box',
                                                WebkitLineClamp: '3',
                                                WebkitBoxOrient: 'vertical'
                                            }}>
                                                {service.description}
                                            </p>
                                            {service.price > 0 && categoryData?.service_type !== 'long' && (
                                                <p className="card-text" style={{ fontWeight: 'bold', fontSize: '12px' }}>
                                                    Price: {service.price} BDT
                                                </p>
                                            )}
                                        </div>
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '10px',
                                            width: '90%',
                                            left: '50%',
                                            transform: 'translateX(-50%)'
                                        }}>
                                            {!addedItems.has(service.id) ? (
                                                <button
                                                    className="btn btn-add-to-cart"
                                                    style={{
                                                        fontSize: '10px',
                                                        width: '100%',
                                                        backgroundColor: '#28a745',
                                                        color: 'white',
                                                        borderRadius: '15px',
                                                        border: 'none',
                                                        fontWeight: 'bold',
                                                        padding: '5px 10px',
                                                        transition: 'background-color 0.3s ease, box-shadow 0.3s ease'
                                                    }}
                                                    onClick={() => addToCart(service.id)}
                                                >
                                                    <i className="fas fa-plus" style={{ fontSize: '16px', marginRight: '5px' }}></i>
                                                    Add
                                                </button>
                                            ) : (
                                                <button
                                                    className="btn btn-added"
                                                    style={{
                                                        fontSize: '10px',
                                                        width: '100%',
                                                        backgroundColor: '#6c757d',
                                                        color: 'white',
                                                        borderRadius: '15px',
                                                        border: 'none',
                                                        fontWeight: 'bold',
                                                        padding: '5px 10px'
                                                    }}
                                                    disabled
                                                >
                                                    Added to Cart
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No services available for this category.</p>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const ShimmerLoader = () => (
    <div className="shimmer-loader">
        {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="shimmer-card">
                <div className="shimmer-image" />
                <div className="shimmer-title" />
                <div className="shimmer-description" />
                <div className="shimmer-price" />
            </div>
        ))}
        <style jsx>{`
            .shimmer-loader { /* styles omitted for brevity */ }
            .shimmer-card { /* styles omitted for brevity */ }
            @keyframes shimmer { /* styles omitted for brevity */ }
        `}</style>
    </div>
);