'use client'
import Layout from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { addCart,removeCart } from "@/features/shopSlice";
import { useDispatch } from "react-redux";
import { useRouter } from 'next/router';


export default function ShopByCategory({ params }) {
    const [activeIndex, setActiveIndex] = useState(2);
    const [categoryData, setCategoryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addedItems, setAddedItems] = useState(new Set()); // Using Set for better performance
    const [isAdding, setIsAdding] = useState(false); // New state to handle the "Adding" process

    const { id } = params; // Destructuring dynamic route param
    const dispatch = useDispatch();

    // Function to add the item to the cart
    const addToCart = async (serviceId) => {
        setIsAdding(true); // Set isAdding to true when adding an item to the cart
        const item = categoryData?.services?.find((item) => item.id === serviceId);

        if (item && (item.service_type === "long" || item.service_type === "short")) {
            const storedServiceType = localStorage.getItem("service_type");
            const storedCategoryId = localStorage.getItem("category_id");

            // Check if the current category matches the stored category
            if (!storedCategoryId || storedCategoryId === id) {
                // Check if service_type in localStorage matches the current item's service_type
                if (!storedServiceType || storedServiceType === item.service_type) {
                    // If no service_type is set or it matches, add the item to the cart
                    dispatch(addCart({ product: item }));
                    setAddedItems((prevAddedItems) => new Set(prevAddedItems).add(serviceId));

                    // Update localStorage with service_type and category_id if not already set
                    if (!storedServiceType) {
                        localStorage.setItem("service_type", item.service_type);
                    }
                    if (!storedCategoryId) {
                        localStorage.setItem("category_id", id);

                    }
                } else {
                    // If the service_type does not match, prompt the user to clear the cart
                    const confirmClear = window.confirm(
                        `Your cart contains items with a different service type (${storedServiceType}). Would you like to clear the cart and add this item instead?`
                    );

                    if (confirmClear) {
                        dispatch(removeCart());
                        setAddedItems(new Set()); // Reset the added items set
                        localStorage.setItem("service_type", item.service_type);
                        localStorage.setItem("category_id", id);
                        dispatch(addCart({ product: item }));
                        setAddedItems((prevAddedItems) => new Set(prevAddedItems).add(serviceId));
                    } else {
                        console.log("User chose not to clear the cart. Item not added.");
                    }
                }
            } else {
                // If the category does not match, prompt the user to clear the cart
                const confirmClear = window.confirm(
                    `You are trying to add an item from a different category. Would you like to clear the cart and add this item instead?`
                );

                if (confirmClear) {
                    dispatch(removeCart());
                    setAddedItems(new Set()); // Reset the added items set
                    localStorage.setItem("service_type", item.service_type);
                    localStorage.setItem("category_id", id);
                    dispatch(addCart({ product: item }));
                    setAddedItems((prevAddedItems) => new Set(prevAddedItems).add(serviceId));
                } else {
                    console.log("User chose not to clear the cart. Item not added.");
                }
            }
        } else {
            console.log("Service type is not 'long' or 'short'. Item not added to cart.");
        }

        setIsAdding(false); // Reset isAdding after the operation
    };

    const handleOnClick = (index) => {
        setActiveIndex(index);
    };

    // Fetch data from the API
    useEffect(() => {
        if (id) {
            fetchCategoryData(id);
        }
    }, [id]);

    const fetchCategoryData = async (categoryId) => {
        try {
            const response = await fetch(`https://api.takecare.ltd/api/v1/categories/${categoryId}`);
            const result = await response.json();

            if (result.success) {
                setCategoryData(result.data);
                // Set the document title here
                document.title = `Take Care - Healthcare at Door Step`;
            } else {
                setError('Failed to fetch category data');
            }
        } catch (err) {
            setError('Error fetching data from the API');
        } finally {
            setLoading(false);
        }
    };

    // If data is still loading, show a shimmer loader
    if (loading) return <ShimmerLoader />;

    // If there was an error fetching data
    if (error) return <div>{error}</div>;

    return (
        <>
            <Layout headerStyle={3} footerStyle={1} breadcrumbTitle={categoryData?.category_name}>
                <div className="product-area pt-70 pb-20">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12 col-md-12">
                                <div className="product-sidebar__product-item">
                                    <div className="row">
                                        {categoryData?.services && categoryData.services.length > 0 ? (
                                            categoryData.services.map(service => (
                                                <div key={service.id} className="col-md-6 col-lg-3 mb-3">
                                                    <div className="card" style={{
                                                        maxWidth: '250px',
                                                        height: '350px',
                                                        margin: '0 auto',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        justifyContent: 'space-between',
                                                        position: 'relative' // Set card container as relative
                                                    }}>
                                                        <img
                                                            src={`https://api.takecare.ltd/${service.service_image_thumbnail}`}
                                                            className="card-img-top"
                                                            alt={service.service_name}
                                                            style={{
                                                                width: '100%',             // Set width to 100% to fit the card
                                                                maxHeight: '150px',       // Set a maximum height
                                                                objectFit: 'contain',     // Maintain aspect ratio without cutting off
                                                            }}
                                                        />
                                                        <div className="card-body"
                                                             style={{padding: '10px', flexGrow: '1'}}>
                                                            <h6 className="card-title" style={{
                                                                fontSize: '14px',
                                                                textAlign: 'center' // Center the text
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
                                                            {/* Conditionally render price only if it's greater than 0 and the service type is not 'long' */}
                                                            {service.price > 0 && categoryData?.service_type !== 'long' && (
                                                                <p className="card-text" style={{ fontWeight: 'bold', fontSize: '12px' }}>
                                                                    Price: {service.price} BDT
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div style={{
                                                            position: 'absolute', // Make the button container absolute
                                                            bottom: '10px',       // Place it at the bottom of the card
                                                            width: '90%',         // Set width to fit within padding
                                                            left: '50%',          // Center it horizontally
                                                            transform: 'translateX(-50%)', // Center alignment
                                                        }}>
                                                            {/* Conditionally render the button if the item is not yet added */}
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
                                                                        transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
                                                                        display: 'flex', // Flexbox for alignment
                                                                        alignItems: 'center', // Center the icon vertically
                                                                        justifyContent: 'center', // Center the icon horizontally
                                                                    }}
                                                                    onClick={() => addToCart(service.id)}
                                                                >
                                                                    <i className="fas fa-plus" style={{
                                                                        fontSize: '16px',
                                                                        marginRight: '5px'
                                                                    }}></i> {/* Font Awesome icon */}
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
                        </div>
                    </div>
                </div>
            </Layout>
        </>
    );
}

// Shimmer Loader Component
const ShimmerLoader = () => {
    return (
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
                .shimmer-loader {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 20px;
                    padding: 20px;
                }

                .shimmer-card {
                    width: 250px;
                    height: 350px;
                    background: #f0f0f0;
                    border-radius: 8px;
                    overflow: hidden;
                    position: relative;
                    animation: pulse 1.5s infinite;
                }

                .shimmer-image {
                    width: 100%;
                    height: 150px;
                    background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
                    background-size: 400% 100%;
                    animation: shimmer 1.5s infinite;
                }

                .shimmer-title,
                .shimmer-description,
                .shimmer-price {
                    margin: 10px 0;
                    height: 12px;
                    background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
                    background-size: 400% 100%;
                    animation: shimmer 1.5s infinite;
                }

                .shimmer-title {
                    width: 70%;
                }

                .shimmer-description {
                    width: 100%;
                }

                .shimmer-price {
                    width: 50%;
                }

                @keyframes shimmer {
                    0% {
                        background-position: -400% 0;
                    }
                    100% {
                        background-position: 400% 0;
                    }
                }

                @keyframes pulse {
                    0% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.02);
                    }
                    100% {
                        transform: scale(1);
                    }
                }
            `}</style>
        </div>
    );
};