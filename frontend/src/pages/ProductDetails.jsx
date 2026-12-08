
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './ProductDetails.css';

// URL se encoded product ID decode karna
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

function ProductDetails() {

    const { id } = useParams();

    // URL se encoded product ID extract karna
    const separatorIndex = id.lastIndexOf('-');

    const encodedId = separatorIndex !== -1
        ? id.substring(separatorIndex + 1)
        : '';

    const productId = decodeProductId(encodedId);

    // Product data states
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Product image states
    const [selectedImage, setSelectedImage] = useState('');
    const [zoomPosition, setZoomPosition] = useState({
        x: 50,
        y: 50
    });
    const [showZoom, setShowZoom] = useState(false);

    // Quantity state
    const [quantity, setQuantity] = useState(1);

    const [buyNowLoading, setBuyNowLoading] = useState(false);
    const [showComingSoon, setShowComingSoon] = useState(false);

    // API se dynamic product images lena
    const productImages = product
        ? (
            product.images?.length > 0
                ? product.images
                : product.image
                    ? [{
                        id: 'main',
                        image: product.image,
                        is_primary: 1
                    }]
                    : []
        )
        : [];

    // API se product fetch karna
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

                // Product data state mein save karna
                setProduct(data.product);

                // Primary image select karna
                const images = data.product.images || [];

                const primaryImage = images.find(
                    image => Number(image.is_primary) === 1
                );

                setSelectedImage(
                    primaryImage?.image ||
                    images[0]?.image ||
                    data.product.image ||
                    ''
                );

            } catch (err) {

                setError(
                    err.message || 'Something went wrong.'
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProduct();

    }, [productId]);

    // Image zoom ke liye cursor position track karna
    const handleMouseMove = (event) => {

        const rect = event.currentTarget.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        setZoomPosition({
            x: Math.max(0, Math.min(100, x)),
            y: Math.max(0, Math.min(100, y))
        });

    };

    // Quantity increase
    const increaseQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    // Quantity decrease, minimum 1
    const decreaseQuantity = () => {
        setQuantity(prev => Math.max(1, prev - 1));
    };

    // Loading screen
    if (loading) {
        return <HomeLoader />;
    }

    // Error screen
    if (error || !product) {
        return (
            <div className="product-details-page">
                <p className="product-error">
                    {error || 'Product not found.'}
                </p>
            </div>
        );
    }

    // Price calculation
    const price = Number(product.price);
    const discountPrice = Number(product.discount_price);

    const hasDiscount =
        product.discount_price !== null &&
        product.discount_price !== undefined &&
        discountPrice > 0 &&
        discountPrice < price;

    const finalPrice = hasDiscount ? discountPrice : price;

    const discountPercentage = hasDiscount
        ? Math.round(((price - discountPrice) / price) * 100)
        : 0;

    return (

        <div className="product-details-page">

            {/* LEFT: Product Images */}
            <div className="product-images">

                {/* Main Image */}
                <div
                    className="main-product-image"
                    onMouseEnter={() => setShowZoom(true)}
                    onMouseLeave={() => setShowZoom(false)}
                    onMouseMove={handleMouseMove}
                >

                    {selectedImage ? (
                        <img
                            src={selectedImage}
                            alt={product.name}
                        />
                    ) : (
                        <p>Product image not available</p>
                    )}

                    <span className="zoom-hint">
                        Move cursor to zoom
                    </span>

                </div>

                
                
                {/* Dynamic Thumbnail Images */}
                <div className="product-thumbnail-list">

                    {productImages.map((image, index) => (

                        <button
                            type="button"
                            key={image.id}
                            className={`product-thumbnail ${
                                image.image === selectedImage ? 'active' : ''
                            }`}
                            onClick={() => setSelectedImage(image.image)}
                            aria-label={`Show product image ${index + 1}`}
                        >

                            <img
                                src={image.image}
                                alt={`${product.name} view ${index + 1}`}
                            />

                        </button>

                    ))}

                </div>


            </div>

            {/* ZOOM PANEL */}
            {showZoom && selectedImage && (

                <div
                    className="product-zoom-panel"
                    style={{
                        backgroundImage: `url("${selectedImage}")`,
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
                    }}
                />

            )}

            {/* RIGHT: Product Information */}
            <div className="product-information">

                <p className="product-category">
                    {product.category_name}
                </p>

                <h1>{product.name}</h1>

                {/* Product Pricing */}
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

                {/* Product Description */}
                <p className="product-description">
                    {product.description}
                </p>

                {/* Product Attributes */}
                {product.attributes && (
                    <div className="product-attributes">

                        {Object.entries(product.attributes).map(([sectionName, items]) => (
                            <section className="attribute-section" key={sectionName}>

                                <h3>
                                    {sectionName.replace(/_/g, ' ')}
                                </h3>

                                {Array.isArray(items) && (
                                    <div className="attribute-list">

                                        {items.map((item, index) => (
                                            typeof item === 'object' ? (
                                                <div className="attribute-item" key={index}>
                                                    <strong>{item.heading}</strong>
                                                    <span>{item.value}</span>
                                                </div>
                                            ) : (
                                                <div className="attribute-description" key={index}>
                                                    {item}
                                                </div>
                                            )
                                        ))}

                                    </div>
                                )}

                            </section>
                        ))}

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
                        <p>Our buying process is currently under development.</p>
                    </div>
                )}

                {/* EXTRA INFORMATION */}
                <div className="product-extra-info">

                    <p><span className="green-tick">✓</span> Secure Payment</p>
                    <p><span className="green-tick">✓</span> Quality Assured</p>
                    <p><span className="green-tick">✓</span> Easy Returns</p>

                </div>

            </div>

        </div>

    );
}

export default ProductDetails;
