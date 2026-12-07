
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './Products.css';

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

                    return (
                        <div className="product-card" key={product.id}>

                            {/* Product Image */}
                            <Link
                                to={productUrl}
                                className="product-image-link"
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                />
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
