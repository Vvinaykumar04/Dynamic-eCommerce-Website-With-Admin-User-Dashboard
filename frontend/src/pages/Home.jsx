
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

// function Home() {
//   const [homeData, setHomeData] = useState(null)
//   const [loading, setLoading]   = useState(true)
//   const [error, setError]       = useState(null)

//   useEffect(() => {
//       fetch('http://localhost:5000/api/home')
//           .then((response) => {
//               if (!response.ok) {
//                   throw new Error('Something went wrong!')
//               }

//               return response.json()
//           })
//           .then((data) => {
//               setHomeData(data)
//           })
//           .catch((error) => {
//               console.error('API Error:', error)
//               setError(error.message)
//           })
//           .finally(() => {
//               setLoading(false)
//           })
//   }, [])

//   if (loading) {
//     return <p>Loading Home Page...</p>
//   }

//   if (error) {
//     return <p>Error: {error}</p>
//   }

//   return (
//     <main>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>{homeData.title}</h1>

//           <p>{homeData.description}</p>

//           <Link to="/about" className="hero-button">
//             Learn More
//           </Link>
//         </div>
//       </section>

//       {/* About, Services and Contact Section */}
//       <section className="home-sections">

//         <div className="section-cards">

//             {homeData.sections.map((section, index) => (
//                 <div className="section-card" key={index}>

//                     <h3>{section.title}</h3>

//                     <p>{section.description}</p>

//                     <Link to={section.link}>
//                         Read More →
//                     </Link>

//                 </div>
//             ))}

//         </div>
//       </section>

//     </main>
//   )
// }

// export default Home







function Home() {
  const products = [
    {
      id: 1,
      name: 'Classic Leather Tote',
      category: 'Everyday Collection',
      price: '₹2,499',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 2,
      name: 'Elegant Shoulder Bag',
      category: 'Luxury Collection',
      price: '₹3,299',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 3,
      name: 'Modern Crossbody',
      category: 'Essentials Collection',
      price: '₹1,999',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 4,
      name: 'Premium Handbag',
      category: 'Signature Collection',
      price: '₹3,899',
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80'
    }
  ]

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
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
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="featured-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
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