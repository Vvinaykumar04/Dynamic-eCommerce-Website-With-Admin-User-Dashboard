
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {

  const products = [
    {
      id: 1,
      name: 'Classic Leather Tote',
      category: 'Everyday Collection',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 2,
      name: 'Elegant Shoulder Bag',
      category: 'Luxury Collection',
      price: 3299,
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 3,
      name: 'Modern Crossbody',
      category: 'Essentials Collection',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 4,
      name: 'Premium Handbag',
      category: 'Signature Collection',
      price: 3899,
      image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=700&q=80'
    }
  ]

  const saleProducts = [
    {
      id: 5,
      name: 'Heritage Classic',
      category: 'Classic Collection',
      price: 4999,
      salePrice: 3499,
      discount: 30,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 6,
      name: 'Golden Heritage',
      category: 'Luxury Collection',
      price: 6999,
      salePrice: 4899,
      discount: 30,
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 7,
      name: 'Modern Chronograph',
      category: 'Modern Collection',
      price: 5999,
      salePrice: 4199,
      discount: 30,
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 8,
      name: 'Midnight Edition',
      category: 'Signature Collection',
      price: 8999,
      salePrice: 6299,
      discount: 30,
      image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=700&q=80'
    }
  ]

  const [slide, setSlide] = useState(0)

  const nextSlide = () => {
    setSlide((prev) => (prev + 1) % saleProducts.length)
  }

  const prevSlide = () => {
    setSlide((prev) =>
      (prev - 1 + saleProducts.length) % saleProducts.length
    )
  }

  return (
    <main className="home-page">

      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">TIMELESS LUXURY</span>

          <h1>
            Carry Elegance.
            <br />
            Carry Your Style.
          </h1>

          <p>
            Discover beautifully crafted bags that complement
            your style and accompany you through every moment.
          </p>

          <Link to="/products" className="hero-button">
            SHOP COLLECTION
          </Link>
        </div>

        <div className="hero-bottom-text">
          <span>ÉLAN COLLECTION</span>
          <span>TIMELESS. ELEGANT. YOU.</span>
        </div>
      </section>


      {/* Featured Collection */}
      <section className="featured-section">

        <div className="section-heading">
          <span className="section-subtitle">CURATED FOR YOU</span>
          <h2>Our Signature Collection</h2>
          <p>
            Timeless pieces designed to make every moment special.
          </p>
        </div>

        <div className="featured-grid">

          {products.map((product) => (
            <div className="featured-card" key={product.id}>

              <div className="featured-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="featured-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>₹{product.price.toLocaleString('en-IN')}</p>
              </div>

            </div>
          ))}

        </div>

        <div className="collection-action">
          <Link to="/products" className="outline-button">
            EXPLORE ALL PRODUCTS
          </Link>
        </div>

      </section>


      {/* Discount Carousel */}
      <section className="sale-section">

        <div className="sale-header">

          <div className="section-heading sale-heading">
            <span className="section-subtitle">LIMITED TIME OFFERS</span>
            <h2>Exclusive Deals</h2>
            <p>
              Exceptional styles. Exclusive prices.
            </p>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous product"
            >
              &#8592;
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next product"
            >
              &#8594;
            </button>
          </div>

        </div>

        <div className="sale-carousel">

          {saleProducts.map((product, index) => (

            <div
              className={`sale-card ${index === slide ? 'active-sale' : ''}`}
              key={product.id}
            >

              <div className="sale-image">

                <img src={product.image} alt={product.name} />

                <span className="discount-badge">
                  -{product.discount}%
                </span>

              </div>

              <div className="sale-info">

                <span className="sale-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="sale-prices">
                  <span className="sale-price">
                    ₹{product.salePrice.toLocaleString('en-IN')}
                  </span>

                  <span className="original-price">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                </div>

              </div>

            </div>

          ))}

        </div>

        <div className="sale-action">
          <Link to="/products" className="outline-button">
            VIEW ALL OFFERS
          </Link>
        </div>

      </section>




  <section className="editorial-section">

    <div className="editorial-grid">

      <Link to="/products" className="editorial-card">
        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"
          alt="Classic watch"
        />
        <div className="editorial-overlay">
          <span>TIMELESS COLLECTION</span>
          <h3>Classic Elegance</h3>
          <p>EXPLORE COLLECTION ↗</p>
        </div>
      </Link>

      <Link to="/products" className="editorial-card">
        <img
          src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85"
          alt="Luxury watch"
        />
        <div className="editorial-overlay">
          <span>NEW ARRIVALS</span>
          <h3>Modern Sophistication</h3>
          <p>DISCOVER MORE ↗</p>
        </div>
      </Link>

      <Link to="/products" className="editorial-card">
        <img
          src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85"
          alt="Elegant wristwatch"
        />
        <div className="editorial-overlay">
          <span>EVERYDAY LUXURY</span>
          <h3>Made to Impress</h3>
          <p>SHOP COLLECTION ↗</p>
        </div>
      </Link>

      <Link to="/products" className="editorial-card">
        <img
          src="https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1000&q=85"
          alt="Premium watch"
        />
        <div className="editorial-overlay">
          <span>EXCLUSIVE EDITION</span>
          <h3>Luxury Redefined</h3>
          <p>VIEW COLLECTION ↗</p>
        </div>
      </Link>

    </div>

  </section>

      {/* Benefits */}
      <section className="benefits-section">

        <div className="benefit">
          <h3>Timeless Design</h3>
          <p>Styles that stay beautiful beyond seasons.</p>
        </div>

        <div className="benefit">
          <h3>Quality Craftsmanship</h3>
          <p>Thoughtfully designed for everyday elegance.</p>
        </div>

        <div className="benefit">
          <h3>Made for You</h3>
          <p>Discover pieces that express your individuality.</p>
        </div>

      </section>




      {/* Brand Banner */}
      <section className="brand-banner">

        <div className="brand-banner-content">

          <span>THE ART OF ELEGANCE</span>

          <h2>
            Style is not just what you wear.
            <br />
            It's how you carry it.
          </h2>

          <Link to="/about" className="hero-button">
            DISCOVER OUR STORY
          </Link>

        </div>

      </section>



      {/* Benefits */}
      <section className="benefits-section">

        <div className="benefit">
          <h3>Timeless Design</h3>
          <p>Styles that stay beautiful beyond seasons.</p>
        </div>

        <div className="benefit">
          <h3>Quality Craftsmanship</h3>
          <p>Thoughtfully designed for everyday elegance.</p>
        </div>

        <div className="benefit">
          <h3>Made for You</h3>
          <p>Discover pieces that express your individuality.</p>
        </div>

      </section>



      

    </main>
  )
}

export default Home
