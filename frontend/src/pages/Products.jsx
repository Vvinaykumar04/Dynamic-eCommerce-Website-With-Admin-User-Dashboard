import { useEffect, useState } from 'react';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './Products.css';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then(response => response.json())
            .then(data => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch(error => {
                console.error('Products Fetch Error:', error);
                setLoading(false);
            });
    }, []);

    // if (loading) {
    //     return <h2>Loading Products...</h2>;
    // }

    if (loading) {
        return <HomeLoader />;
    }

    return (
        <div>
            <h1>Women's Bags Collection</h1>

            <div className="products-container">
                {products.map(product => (
                    <div className="product-card" key={product.id}>

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <h3>{product.name}</h3>

                        <p>{product.description}</p>

                        <p>Category: {product.category_name}</p>

                        <p>
                            <del>₹{product.price}</del>
                            {' '}
                            <strong>₹{product.discount_price || product.price}</strong>
                        </p>

                        <button>Add to Cart</button>
                        <button>Buy Now</button>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;
