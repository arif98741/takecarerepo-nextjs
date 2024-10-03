'use client'
import Layout from "@/components/layout/Layout"
import { useEffect, useState } from "react"

export default function ShopByCategory({ params }) {
    const [activeIndex, setActiveIndex] = useState(2)
    const [categoryData, setCategoryData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { id } = params // Destructuring dynamic route param

    const handleOnClick = (index) => {
        setActiveIndex(index)
    }

    // Fetch data from the API
    useEffect(() => {
        if (id) {
            console.log("Fetching category data for ID:", id);
            fetchCategoryData(id);
        }
    }, [id]);

    const fetchCategoryData = async (categoryId) => {
        try {
            const response = await fetch(`https://api.takecare.ltd/api/v1/categories/${categoryId}`)
            const result = await response.json()

            if (result.success) {
                setCategoryData(result.data)
            } else {
                setError('Failed to fetch category data')
            }
        } catch (err) {
            setError('Error fetching data from the API')
        } finally {
            setLoading(false)
        }
    }

    // If data is still loading, show a loading message
    if (loading) return <div>Loading...</div>

    // If there was an error fetching data
    if (error) return <div>{error}</div>

    return (
        <>
            <Layout headerStyle={3} footerStyle={1} breadcrumbTitle={categoryData?.category_name}>
                <div className="product-area pt-70 pb-20">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12 col-md-12">
                                <div className="product-sidebar__product-item">
                                    {/*<h2>Category: {categoryData?.category_name}</h2>*/}
                                    <div className="row">
                                        {categoryData?.services && categoryData.services.length > 0 ? (
                                            categoryData.services.map(service => (
                                                <div key={service.id} className="col-md-6 col-lg-4 mb-3">
                                                    <div className="card" style={{ maxWidth: '250px', height: '350px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
                                                        <img
                                                            src={`https://api.takecare.ltd/${service.service_image_thumbnail}`}
                                                            className="card-img-top"
                                                            alt={service.service_name}
                                                            style={{ height: '150px', objectFit: 'cover' }}
                                                        />
                                                        <div className="card-body" style={{ padding: '10px', flexGrow: '1' }}>
                                                            <h6 className="card-title" style={{ fontSize: '14px' }}>{service.service_name}</h6>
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
    )
}
