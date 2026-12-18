
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './Products.css';

// Product image URL helper
const getProductImage = (image) => {
    if (!image) return '';

    // Already a complete URL
    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    const path = image.replace(/^\/+/, '');

    // Example: uploads/products/image.jpg
    if (path.startsWith('uploads/')) {
        return `${API_URL}/${path}`;
    }

    // Example: products/image.jpg
    if (path.startsWith('products/')) {
        return `${API_URL}/uploads/${path}`;
    }

    // Example: image.jpg
    return `${API_URL}/uploads/products/${path}`;
};

// Product ID ko URL-safe Base64 mein encode karna
const encodeProductId = (id) => {
    return btoa(String(id))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
};

// Product name ko URL-friendly banana
const createProductSlug = (name) => {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                return response.json();
            })
            .then(data => {
                setProducts(data.products || []);
                setLoading(false);
            })
            .catch(error => {
                console.error('Products Fetch Error:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <HomeLoader />;
    }

    return (
        <div className="products-page">

            <h1>Women's Bags Collection</h1>

            <div className="products-container">

                {products.map(product => {

                    const encodedId = encodeProductId(product.id);
                    const productSlug = createProductSlug(product.name);

                    const productUrl = `/products/${productSlug}-${encodedId}`;

                    const productImage = getProductImage(product.image);

                    return (
                        <div className="product-card" key={product.id}>

                            {/* Product Image */}
                            <Link
                                to={productUrl}
                                className="product-image-link"
                            >
                                {productImage ? (
                                    <img
                                        src={productImage}
                                        alt={product.name}
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                ) : (
                                    <div className="product-image-placeholder">
                                        Image not available
                                    </div>
                                )}
                            </Link>

                            {/* Product Name */}
                            <Link
                                to={productUrl}
                                className="product-name-link"
                            >
                                <h3>{product.name}</h3>
                            </Link>

                            <p>{product.description}</p>

                            <p>
                                Category: {product.category_name}
                            </p>

                            <p>
                                <del>₹{product.price}</del>
                                {' '}
                                <strong>
                                    ₹{product.discount_price || product.price}
                                </strong>
                            </p>

                            <button type="button">
                                Add to Cart
                            </button>

                            <button type="button">
                                Buy Now
                            </button>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default Products;
