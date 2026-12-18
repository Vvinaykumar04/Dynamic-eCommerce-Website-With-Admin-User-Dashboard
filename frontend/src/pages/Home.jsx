
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './Home.css';

function Home() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [slide, setSlide] = useState(0);

  // Fetch Home Page Data
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        console.log('Home API URL:', API_URL);

        const response = await fetch(`${API_URL}/api/home`);

        console.log('Home API Status:', response.status);

        const result = await response.json();

        console.log('Home API Response:', result);

        if (!response.ok) {
          throw new Error(
            result.message || 'Failed to fetch Home page data'
          );
        }

        if (result.success === false) {
          throw new Error(
            result.message || 'Failed to load Home page data'
          );
        }

        // Support both { success, data } and direct data responses
        const data = result.data ?? result;

        setHomeData(data);

      } catch (error) {
        console.error('Home API Error:', error);
        setError(error.message || 'Unable to load Home page data');
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);


  // Product Data
  const products = homeData?.featuredProducts || [];
  const saleProducts = homeData?.saleProducts || [];
  const editorialCards = homeData?.editorialCards || [];
  const benefits = homeData?.benefits || [];

  const storyBanner = homeData?.storyBanner?.[0] || null;
  const hero = homeData?.hero?.[0] || null;


  // =====================================
  // RESPONSIVE CAROUSEL CONFIGURATION
  // =====================================

  const [visibleProducts, setVisibleProducts] = useState(
    window.innerWidth <= 768 ? 2 : 4
  );

  // Detect Screen Size
  useEffect(() => {
    const handleResize = () => {
      setVisibleProducts(
        window.innerWidth <= 768 ? 2 : 4
      );
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);


  // Maximum Slide Calculation
  const maxSlide = Math.max(
    0,
    saleProducts.length - visibleProducts
  );


  // Reset Slide When Screen Size Changes
  useEffect(() => {
    setSlide((prev) => Math.min(prev, maxSlide));
  }, [maxSlide]);


  // Next Slide
  const nextSlide = () => {
    setSlide((prev) => Math.min(prev + 1, maxSlide));
  };


  // Previous Slide
  const prevSlide = () => {
    setSlide((prev) => Math.max(prev - 1, 0));
  };


  // =====================================
  // CALCULATE DISCOUNT
  // =====================================

  const calculateDiscount = (price, discountPrice) => {
    const originalPrice = Number(price);
    const salePrice = Number(discountPrice);

    if (
      !Number.isFinite(originalPrice) ||
      !Number.isFinite(salePrice) ||
      originalPrice <= 0 ||
      salePrice <= 0
    ) {
      return 0;
    }

    return Math.round(
      ((originalPrice - salePrice) / originalPrice) * 100
    );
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

  if (error) {
    return (
      <div className="home-error">
        <p>{error}</p>
      </div>
    );
  }


  // =====================================
  // EMPTY DATA
  // =====================================

  if (!homeData) {
    return (
      <div className="home-error">
        <p>Home page data is not available.</p>
      </div>
    );
  }


  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <main className="home-page">


      {/* =====================================
          HERO BANNER
      ===================================== */}

      {hero && (
        <section
          className="hero"
          style={{
            '--hero-image': `url("${hero.image_url}")`
          }}
        >

          <div className="hero-overlay"></div>

          <div className="hero-content">

            <span className="hero-tag">
              {hero.tag}
            </span>

            <h1>{hero.title}</h1>

            <p>{hero.description}</p>

            <Link
              to={hero.button_link || '/products'}
              className="hero-button"
            >
              {hero.button_text}
            </Link>

          </div>

          <div className="hero-bottom-text">
            <span>{hero.bottom_left_text}</span>
            <span>{hero.bottom_right_text}</span>
          </div>

        </section>
      )}


      {/* =====================================
          FEATURED COLLECTION
      ===================================== */}

      <section className="featured-section">

        <div className="section-heading">

          <span className="section-subtitle">
            CURATED FOR YOU
          </span>

          <h2>Our Signature Collection</h2>

          <p>
            Timeless pieces designed to make every moment special.
          </p>

        </div>


        <div className="featured-grid">

          {products.map((product) => (

            <div
              className="featured-card"
              key={product.id}
            >

              <div className="featured-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

              </div>

              <div className="featured-info">

                <span>
                  {product.category_name || 'Uncategorized'}
                </span>

                <h3>{product.name}</h3>

                <p>
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </p>

              </div>

            </div>

          ))}

        </div>


        <div className="collection-action">

          <Link
            to="/products"
            className="outline-button"
          >
            EXPLORE ALL PRODUCTS
          </Link>

        </div>

      </section>


      {/* =====================================
          EXCLUSIVE DEALS CAROUSEL
      ===================================== */}

      <section className="sale-section">

        <div className="sale-header">

          <div className="section-heading sale-heading">

            <span className="section-subtitle">
              LIMITED TIME OFFERS
            </span>

            <h2>Exclusive Deals</h2>

            <p>
              Exceptional styles. Exclusive prices.
            </p>

          </div>


          {/* Carousel Controls */}

          <div className="carousel-controls">

            <button
              type="button"
              onClick={prevSlide}
              disabled={slide === 0}
              aria-label="Previous product"
            >
              &#8592;
            </button>

            <button
              type="button"
              onClick={nextSlide}
              disabled={slide === maxSlide}
              aria-label="Next product"
            >
              &#8594;
            </button>

          </div>

        </div>


        {/* Carousel */}

        <div className="sale-carousel">

          <div
            className="sale-track"
            style={{
              transform: `translateX(calc(${slide} * (-100% / ${visibleProducts} - ${
                visibleProducts === 4 ? 6.25 : 6
              }px)))`
            }}
          >

            {saleProducts.map((product) => (

              <div
                className="sale-card"
                key={product.id}
              >

                <div className="sale-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <span className="discount-badge">

                    -{calculateDiscount(
                      product.price,
                      product.discount_price
                    )}%

                  </span>

                </div>


                <div className="sale-info">

                  <h3>{product.name}</h3>

                  <div className="sale-prices">

                    <span className="sale-price">

                      ₹{Number(
                        product.discount_price
                      ).toLocaleString('en-IN')}

                    </span>

                    <span className="original-price">

                      ₹{Number(
                        product.price
                      ).toLocaleString('en-IN')}

                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>


        <div className="sale-action">

          <Link
            to="/products"
            className="outline-button"
          >
            VIEW ALL OFFERS
          </Link>

        </div>

      </section>


      {/* =====================================
          EDITORIAL SECTION
      ===================================== */}

      <section className="editorial-section">

        <div className="editorial-grid">

          {editorialCards.map((card) => (

            <Link
              to={card.button_link || '/products'}
              className="editorial-card"
              key={card.id}
            >

              <img
                src={card.image_url}
                alt={card.title}
              />

              <div className="editorial-overlay">

                <span>{card.tag}</span>

                <h3>{card.title}</h3>

                <p>{card.button_text} ↗</p>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* =====================================
          BENEFITS SECTION
      ===================================== */}

      <section className="benefits-section">

        {benefits.map((benefit, index) => (

          <div
            className="benefit"
            key={benefit.id ?? index}
          >

            <h3>{benefit.title}</h3>

            <p>{benefit.description}</p>

          </div>

        ))}

      </section>


      {/* =====================================
          BRAND STORY BANNER
      ===================================== */}

      {storyBanner && (

        <section
          className="brand-banner"
          style={{
            '--brand-banner-image': `url("${storyBanner.image_url}")`
          }}
        >

          <div className="brand-banner-content">

            <span>{storyBanner.tag}</span>

            <h2>{storyBanner.title}</h2>

            <Link
              to={storyBanner.button_link || '/products'}
              className="hero-button"
            >
              {storyBanner.button_text}
            </Link>

          </div>

        </section>

      )}




{/* =====================================
    OUR MANUFACTURING PROCESS
===================================== */}

<section className="manufacturing-section">

  <div className="manufacturing-content">

    <span className="section-subtitle">
      CRAFTED WITH CARE
    </span>

    <h2>Our Manufacturing Process</h2>

    <p>
      Every piece we create reflects our commitment to quality,
      craftsmanship, and timeless design.
    </p>

    <p>
      From carefully selecting premium materials to the final
      finishing touches, each step is handled with precision
      and attention to detail.
    </p>

    <p>
      Our manufacturing process combines skilled craftsmanship
      with thoughtful design to create products that are
      beautiful, durable, and made to last.
    </p>

  </div>

  <div className="manufacturing-grid">

    <div className="manufacturing-image">
      <img src="https://drive.google.com/file/d/1t-fqRa68209JRxUsktNi7V4ohsCtnf6u/view?usp=sharing" alt="Material selection process" />
    </div>

    <div className="manufacturing-image">
      <img src="https://drive.google.com/file/d/1t-fqRa68209JRxUsktNi7V4ohsCtnf6u/view?usp=sharing" alt="Product craftsmanship" />
    </div>

    <div className="manufacturing-image">
      <img src="https://drive.google.com/file/d/1t-fqRa68209JRxUsktNi7V4ohsCtnf6u/view?usp=sharing" alt="Quality stitching process" />
    </div>

    <div className="manufacturing-image">
      <img src="https://drive.google.com/file/d/1t-fqRa68209JRxUsktNi7V4ohsCtnf6u/view?usp=sharing" alt="Product finishing process" />
    </div>

  </div>

</section>


    </main>
  );
}

export default Home;
