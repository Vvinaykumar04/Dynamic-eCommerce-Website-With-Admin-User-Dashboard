
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './ProductDetails.css';

// URL se encoded product ID decode karne ke liye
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

    // Last hyphen ke baad encoded ID extract karna
    const separatorIndex = id.lastIndexOf('-');

    const encodedId = separatorIndex !== -1
        ? id.substring(separatorIndex + 1)
        : '';

    const productId = decodeProductId(encodedId);

    console.log('URL ID:', id);
    console.log('Encoded ID:', encodedId);
    console.log('Decoded Product ID:', productId);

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

    // Temporary gallery images
    // Inhe baad mein database ki product_images table se load karenge.
    const productImages = product
        ? [
            product.image,
            "https://placehold.co/600x400?text=Tote+Bag",
            "https://placehold.co/600x400?text=Tote+Bag",
            "https://placehold.co/600x400?text=Tote+Bag",
            "https://placehold.co/600x400?text=Tote+Bag",
            "https://placehold.co/600x400?text=Tote+Bag",
        ].filter(Boolean)
        : [];

    // API se single product fetch karna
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

                setProduct(data.product);
                setSelectedImage(data.product.image || '');

            } catch (err) {
                setError(err.message || 'Something went wrong.');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productId]);

    // Cursor position track karna for image zoom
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

    const discountPercentage =
        price > 0 && discountPrice < price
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
                    <img
                        src={selectedImage || product.image}
                        alt={product.name}
                    />

                    <span className="zoom-hint">
                        Move cursor to zoom
                    </span>
                </div>

                {/* Thumbnail Images */}
                <div className="product-thumbnail-list">

                    {productImages
                        .filter(image => image !== selectedImage)
                        .map((image, index) => (
                            <button
                                type="button"
                                key={image}
                                className="product-thumbnail"
                                onClick={() => setSelectedImage(image)}
                                aria-label={`Show product image ${index + 1}`}
                            >
                                <img
                                    src={image}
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

                    {discountPercentage > 0 && (
                        <del>₹{price.toLocaleString('en-IN')}</del>
                    )}

                    <strong>
                        ₹{discountPrice.toLocaleString('en-IN')}
                    </strong>

                    {discountPercentage > 0 && (
                        <span>{discountPercentage}% OFF</span>
                    )}

                </div>

                {/* Product Description */}
                <p className="product-description">
                    {product.description}
                </p>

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
                        onClick={() => {
                            console.log('Buy Now:', {
                                productId: product.id,
                                quantity
                            });
                        }}
                    >
                        Buy Now
                    </button>

                </div>

                {/* EXTRA INFORMATION */}
                <div className="product-extra-info">
                    <p>✓ Secure Payment</p>
                    <p>✓ Quality Assured</p>
                    <p>✓ Easy Returns</p>
                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
