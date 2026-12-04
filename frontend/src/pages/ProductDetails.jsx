
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetails.css';

function ProductDetails() {
    const { id } = useParams();

    const product = {
        id,
        name: "Premium Women's Handbag",
        description:
            "A stylish and elegant handbag designed for everyday use. Perfect for office, shopping and casual outings.",
        price: 2499,
        discount_price: 1499,
        category_name: "Women's Bags",
        rating: 4.5,
        reviews: 125,
        stock: "In Stock"
    };

    const productImages = [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1600&h=1600&fit=crop&q=90",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1600&h=1600&fit=crop&q=90",
    "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=1600&h=1600&fit=crop&q=90",
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1600&h=1600&fit=crop&q=90",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1600&h=1600&fit=crop&q=90&sat=-50"
    ];

    const [selectedImage, setSelectedImage] = useState(productImages[0]);
    const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
    const [showZoom, setShowZoom] = useState(false);

    // Track cursor position inside main image
    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        setZoomPosition({
            x: Math.max(0, Math.min(100, x)),
            y: Math.max(0, Math.min(100, y))
        });
    };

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
                        src={selectedImage}
                        alt={product.name}
                    />

                    <span className="zoom-hint">
                        Move cursor to zoom
                    </span>
                </div>

                {/* Thumbnail Images Below Main Image */}
                <div className="product-thumbnail-list">
                    {productImages
                    .filter((image) => image !== selectedImage)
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

            {/* ZOOM PANEL: Overlays Product Information */}
            {showZoom && (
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

                <div className="product-rating">
                    <span>★★★★★</span>
                    <p>{product.rating} ({product.reviews} Reviews)</p>
                </div>

                <div className="product-pricing">
                    <del>₹{product.price}</del>
                    <strong>₹{product.discount_price}</strong>
                    <span>40% OFF</span>
                </div>

                <p className="product-description">
                    {product.description}
                </p>

                <p className="product-stock">
                    {product.stock}
                </p>

                <div className="product-quantity">
                    <label>Quantity:</label>
                    <button type="button">-</button>
                    <span>1</span>
                    <button type="button">+</button>
                </div>

                <div className="product-actions">
                    <button className="add-cart-btn" type="button">
                        Add to Cart
                    </button>

                    <button className="buy-now-btn" type="button">
                        Buy Now
                    </button>
                </div>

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
