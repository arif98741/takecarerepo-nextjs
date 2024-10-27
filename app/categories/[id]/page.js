'use client'
import Layout from "@/components/layout/Layout"
import { useEffect, useState } from "react"
import { addCart } from "@/features/shopSlice";
import { useDispatch } from "react-redux";

export default function ShopByCategory({ params }) {
    const [activeIndex, setActiveIndex] = useState(2);
    const [categoryData, setCategoryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addedItems, setAddedItems] = useState([]); // Track items added to the cart

    const { id } = params; // Destructuring dynamic route param
    const dispatch = useDispatch();

    // Function to add the item to the cart
    const addToCart = (serviceId) => {
        const item = categoryData?.services?.find((item) => item.id === serviceId);
        console.log(item);
        dispatch(addCart({ product: item }));
        setAddedItems((prevAddedItems) => [...prevAddedItems, serviceId]); // Add item ID to the addedItems list
    };

    const handleOnClick = (index) => {
        setActiveIndex(index);
    };

    // Fetch data from the API
    useEffect(() => {
        if (id) {
            console.log("Fetching category data for ID:", id);
            fetchCategoryData(id);
        }
    }, [id]);

    const fetchCategoryData = async (categoryId) => {
        try {
            const response = await fetch(`https://api.takecare.ltd/api/v1/categories/${categoryId}`);
            const result = await response.json();

            if (result.success) {
                setCategoryData(result.data);
            } else {
                setError('Failed to fetch category data');
            }
        } catch (err) {
            setError('Error fetching data from the API');
        } finally {
            setLoading(false);
        }
    };

    // If data is still loading, show a loading message
    if (loading) return <div>Loading...</div>;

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
                                        {categoryData?.services && categoryData.services?.length > 0 ? (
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
                                                            style={{ height: '150px', objectFit: 'cover' }}
                                                        />
                                                        <div className="card-body" style={{ padding: '10px', flexGrow: '1' }}>
                                                            <h6 className="card-title" style={{ fontSize: '14px' }}>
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
                                                            <p className="card-text" style={{ fontWeight: 'bold', fontSize: '12px' }}>
                                                                Price: {service.price} BDT
                                                            </p>
                                                        </div>
                                                        <div style={{
                                                            position: 'absolute', // Make the button container absolute
                                                            bottom: '10px',       // Place it at the bottom of the card
                                                            width: '90%',         // Set width to fit within padding
                                                            left: '50%',          // Center it horizontally
                                                            transform: 'translateX(-50%)', // Center alignment
                                                        }}>
                                                            {/* Conditionally render the button if the item is not yet added */}
                                                            {!addedItems.includes(service.id) ? (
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
                                                                    Add to Cart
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