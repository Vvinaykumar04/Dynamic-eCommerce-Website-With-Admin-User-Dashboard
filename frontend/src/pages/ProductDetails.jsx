
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './ProductDetails.css';


// =====================================
// DECODE PRODUCT ID
// =====================================

const decodeProductId = (encodedId) => {
    try {
        const base64 = encodedId
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const paddedBase64 = base64.padEnd(
            Math.ceil(base64.length / 4) * 4,
            '='
        );

        const decodedId = atob(paddedBase64);

        if (!/^[1-9]\d*$/.test(decodedId)) {
            return null;
        }

        return decodedId;

    } catch {
        return null;
    }
};


// =====================================
// IMAGE URL HELPER
// =====================================

const getImageUrl = (image) => {
    if (!image || typeof image !== 'string') {
        return '';
    }

    const value = image.trim();

    if (!value) {
        return '';
    }

    // Already full URL
    if (/^https?:\/\//i.test(value)) {
        return value;
    }

    const cleanPath = value.replace(/^\/+/, '');

    // Database path: uploads/products/image.jpg
    if (cleanPath.startsWith('uploads/')) {
        return `${API_URL}/${cleanPath}`;
    }

    // Database path: products/image.jpg
    if (cleanPath.startsWith('products/')) {
        return `${API_URL}/uploads/${cleanPath}`;
    }

    // Only filename stored in database
    return `${API_URL}/uploads/products/${cleanPath}`;
};


// =====================================
// ATTRIBUTE SECTION TITLES
// =====================================

const sectionTitles = {
    top_highlights: 'Top Highlights',
    about_this_item: 'About This Item',
    additional_information: 'Additional Information',
    product_details: 'Product Details'
};


// =====================================
// PRODUCT DETAILS COMPONENT
// =====================================

function ProductDetails() {

    const { id } = useParams();

    // Extract encoded ID from last URL segment
    const separatorIndex = (id || '').lastIndexOf('-');

    const encodedId = separatorIndex !== -1
        ? id.substring(separatorIndex + 1)
        : '';

    const productId = decodeProductId(encodedId);


    // =====================================
    // STATES
    // =====================================

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [selectedImage, setSelectedImage] = useState('');

    const [zoomPosition, setZoomPosition] = useState({
        x: 50,
        y: 50
    });

    const [showZoom, setShowZoom] = useState(false);

    const [quantity, setQuantity] = useState(1);

    const [buyNowLoading, setBuyNowLoading] = useState(false);
    const [showComingSoon, setShowComingSoon] = useState(false);


    // =====================================
    // PRODUCT IMAGES
    // =====================================

    // Use only product_images table images.
    // Do not add product.image as another thumbnail.
    const productImages = Array.isArray(product?.images)
        ? product.images.filter(item => item?.image)
        : [];


    // =====================================
    // FETCH PRODUCT
    // =====================================

    useEffect(() => {

        const fetchProduct = async () => {

            if (!productId) {
                setError('Invalid product URL.');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `${API_URL}/api/products/${productId}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Product not found.'
                    );
                }

                const fetchedProduct = data.product;

                console.log("PRODUCT DATA:", fetchedProduct);
                console.log("PRODUCT IMAGES:", fetchedProduct.images);

                setProduct(fetchedProduct);

                // Select first actual image.
                // Backend already sorts primary image first.
                const images = Array.isArray(fetchedProduct.images)
                    ? fetchedProduct.images
                    : [];

                const primaryImage = images.find(
                    image => Number(image.is_primary) === 1
                );

                const firstImage =
                    primaryImage?.image ||
                    images[0]?.image ||
                    '';

                setSelectedImage(firstImage);

            } catch (err) {

                console.error('Product Fetch Error:', err);

                setError(
                    err.message || 'Something went wrong.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [productId]);


    // =====================================
    // IMAGE ZOOM
    // =====================================

    const handleMouseMove = (event) => {

        const rect = event.currentTarget.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        setZoomPosition({
            x: Math.max(0, Math.min(100, x)),
            y: Math.max(0, Math.min(100, y))
        });
    };


    // =====================================
    // QUANTITY
    // =====================================

    const increaseQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decreaseQuantity = () => {
        setQuantity(prev => Math.max(1, prev - 1));
    };


    // =====================================
    // LOADING
    // =====================================

    if (loading) {
        return <HomeLoader />;
    }


    // =====================================
    // ERROR
    // =====================================

    if (error || !product) {
        return (
            <div className="product-details-page">
                <p className="product-error">
                    {error || 'Product not found.'}
                </p>
            </div>
        );
    }


    // =====================================
    // PRICE CALCULATION
    // =====================================

    const price = Number(product.price);
    const discountPrice = Number(product.discount_price);

    const hasDiscount =
        product.discount_price !== null &&
        product.discount_price !== undefined &&
        discountPrice > 0 &&
        discountPrice < price;

    const finalPrice = hasDiscount
        ? discountPrice
        : price;

    const discountPercentage = hasDiscount
        ? Math.round(((price - discountPrice) / price) * 100)
        : 0;


    // =====================================
    // PRODUCT ATTRIBUTES
    // =====================================

    let productAttributes = product.attributes;

    if (typeof productAttributes === 'string') {
        try {
            productAttributes = JSON.parse(productAttributes);
        } catch {
            productAttributes = {};
        }
    }

    if (
        !productAttributes ||
        typeof productAttributes !== 'object' ||
        Array.isArray(productAttributes)
    ) {
        productAttributes = {};
    }


    // =====================================
    // MAIN JSX
    // =====================================

    return (

        <div className="product-details-page">

            {/* LEFT: PRODUCT IMAGES */}

            <div className="product-images">

                {/* MAIN IMAGE */}

                <div
                    className="main-product-image"
                    onMouseEnter={() => setShowZoom(true)}
                    onMouseLeave={() => setShowZoom(false)}
                    onMouseMove={handleMouseMove}
                >

                    {selectedImage ? (
                        <img
    src={getImageUrl(selectedImage)}
    alt={product.name}
    onLoad={(e) => {
        console.log("Loaded Image:", e.currentTarget.src);
    }}
    onError={(e) => {
        console.log("Image Load Error:", e.currentTarget.src);
    }}
/>
                    ) : (
                        <p>Product image not available</p>
                    )}

                    {selectedImage && (
                        <span className="zoom-hint">
                            Move cursor to zoom
                        </span>
                    )}

                </div>


                {/* ACTUAL PRODUCT THUMBNAILS */}

                {productImages.length > 0 && (
                    <div className="product-thumbnail-list">

                        {productImages.map((image, index) => (

                            <button
                                type="button"
                                key={image.id ?? index}
                                className={`product-thumbnail ${
                                    image.image === selectedImage
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => {
                                    setSelectedImage(image.image);
                                }}
                                aria-label={`Show product image ${index + 1}`}
                            >

                                <img
                                    src={getImageUrl(image.image)}
                                    alt={`${product.name} view ${index + 1}`}
                                />

                            </button>

                        ))}

                    </div>
                )}

            </div>


            {/* ZOOM PANEL */}

            {showZoom && selectedImage && (
                <div
                    className="product-zoom-panel"
                    style={{
                        backgroundImage: `url("${getImageUrl(selectedImage)}")`,
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
                    }}
                />
            )}


            {/* RIGHT: PRODUCT INFORMATION */}

            <div className="product-information">

                <p className="product-category">
                    {product.category_name}
                </p>

                <h1>{product.name}</h1>


                {/* PRODUCT PRICING */}

                <div className="product-pricing">

                    {hasDiscount && (
                        <del>
                            ₹{price.toLocaleString('en-IN')}
                        </del>
                    )}

                    <strong>
                        ₹{finalPrice.toLocaleString('en-IN')}
                    </strong>

                    {hasDiscount && (
                        <span>
                            {discountPercentage}% OFF
                        </span>
                    )}

                </div>


                {/* PRODUCT DESCRIPTION */}

                <p className="product-description">
                    {product.description}
                </p>


                {/* PRODUCT ATTRIBUTES */}

                {Object.keys(productAttributes).length > 0 && (

                    <div className="product-attributes">

                        {Object.entries(productAttributes).map(
                            ([sectionName, items]) => {

                                if (!Array.isArray(items)) {
                                    return null;
                                }

                                return (

                                    <section
                                        className="attribute-section"
                                        key={sectionName}
                                    >

                                        <h3>
                                            {sectionTitles[sectionName] ||
                                                sectionName
                                                    .replace(/_/g, ' ')
                                                    .replace(/\b\w/g, char => char.toUpperCase())}
                                        </h3>


                                        <div className="attribute-list">

                                            {items.map((item, index) => {

                                                // Object item
                                                if (
                                                    item &&
                                                    typeof item === 'object'
                                                ) {

                                                    return (

                                                        <div
                                                            className={
                                                                sectionName === 'about_this_item'
                                                                    ? 'attribute-description'
                                                                    : 'attribute-item'
                                                            }
                                                            key={index}
                                                        >

                                                            {item.title && (
                                                                <strong>
                                                                    {item.title}
                                                                </strong>
                                                            )}

                                                            {item.value !== undefined && (
                                                                <span>
                                                                    {item.value}
                                                                </span>
                                                            )}

                                                            {item.description && (
                                                                <p>
                                                                    {item.description}
                                                                </p>
                                                            )}

                                                        </div>

                                                    );
                                                }


                                                // Simple string item
                                                return (
                                                    <div
                                                        className="attribute-description"
                                                        key={index}
                                                    >
                                                        {item}
                                                    </div>
                                                );

                                            })}

                                        </div>

                                    </section>

                                );
                            }
                        )}

                    </div>

                )}


                {/* PRODUCT QUANTITY */}

                <div className="product-quantity">

                    <label>Quantity:</label>

                    <div className="quantity-controls">

                        <button
                            type="button"
                            className="quantity-btn"
                            onClick={decreaseQuantity}
                            disabled={quantity <= 1}
                        >
                            −
                        </button>

                        <span className="quantity-value">
                            {quantity}
                        </span>

                        <button
                            type="button"
                            className="quantity-btn"
                            onClick={increaseQuantity}
                        >
                            +
                        </button>

                    </div>

                </div>


                {/* PRODUCT ACTION BUTTONS */}

                <div className="product-actions">

                    <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => {
                            console.log('Add to Cart:', {
                                productId: product.id,
                                quantity
                            });
                        }}
                    >
                        Add to Cart
                    </button>


                    <button
                        type="button"
                        className="buy-now-btn"
                        disabled={buyNowLoading}
                        onClick={() => {

                            setBuyNowLoading(true);
                            setShowComingSoon(false);

                            setTimeout(() => {
                                setBuyNowLoading(false);
                                setShowComingSoon(true);
                            }, 500);

                        }}
                    >
                        {buyNowLoading ? 'Processing...' : 'Buy Now'}
                    </button>

                </div>


                {showComingSoon && (
                    <div className="coming-soon-message">
                        <strong>Coming Soon!</strong>
                        <p>
                            Our buying process is currently under development.
                        </p>
                    </div>
                )}


                {/* EXTRA INFORMATION */}

                <div className="product-extra-info">

                    <p>
                        <span className="green-tick">✓</span>
                        Secure Payment
                    </p>

                    <p>
                        <span className="green-tick">✓</span>
                        Quality Assured
                    </p>

                    <p>
                        <span className="green-tick">✓</span>
                        Easy Returns
                    </p>

                </div>

            </div>

        </div>

    );
}

export default ProductDetails;
