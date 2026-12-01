
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import HomeLoader from '../components/HomeLoader'
import './Home.css'

function Home() {

  const [homeData, setHomeData] = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {

    const fetchHomeData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/home')

        if (!response.ok) {
          throw new Error('Failed to fetch Home page data')
        }

        const result = await response.json()

        setHomeData(result.data)

      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchHomeData()

  }, [])

  const products = homeData?.featuredProducts || []

  const saleProducts = homeData?.saleProducts || [];

  const [slide, setSlide] = useState(0)

  const nextSlide = () => {
    setSlide((prev) => (prev + 1) % saleProducts.length)
  }

  const prevSlide = () => {
    setSlide((prev) =>
      (prev - 1 + saleProducts.length) % saleProducts.length
    )
  }

 

  const calculateDiscount = (price, discountPrice) => {

    const originalPrice = Number(price);
    const salePrice = Number(discountPrice);

    if (originalPrice <= 0 || salePrice <= 0) {
      return 0;
    }

    return Math.round(
      ((originalPrice - salePrice) / originalPrice) * 100
    );

  };




  // 8. Loading and error conditions
  if (loading) {
    return <HomeLoader />
  }

  if (error) {
    return (
      <div className="home-error">
        <p>{error}</p>
      </div>
    )
  }

  return (
    <main className="home-page">

      {/* Hero Banner */}
      <section
        className="hero"
        style={{
          '--hero-image': `url("${homeData.hero[0].image_url}")`
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">
            {homeData.hero[0].tag}
          </span>

          <h1>
            {homeData.hero[0].title}
          </h1>

          <p>
            {homeData.hero[0].description}
          </p>

          <Link
            to={homeData.hero[0].button_link}
            className="hero-button"
          >
            {homeData.hero[0].button_text}
          </Link>
        </div>

        <div className="hero-bottom-text">
          <span>{homeData.hero[0].bottom_left_text}</span>
          <span>{homeData.hero[0].bottom_right_text}</span>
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
                <span>{product.category_name || 'Uncategorized'}</span>
                <h3>{product.name}</h3>
                <p>₹{Number(product.price).toLocaleString('en-IN')}</p>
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
                -{calculateDiscount(product.price, product.discount_price)}%
              </span>

              </div>

              <div className="sale-info">

                <span className="sale-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="sale-prices">
                  <span className="sale-price">
                    ₹{product.discount_price.toLocaleString('en-IN')}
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



      



      

    </main>
  )
}

export default Home
