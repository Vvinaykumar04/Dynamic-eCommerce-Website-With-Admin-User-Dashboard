
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const [homeData, setHomeData] = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
      fetch('http://localhost:5000/api/home')
          .then((response) => {
              if (!response.ok) {
                  throw new Error('Something went wrong!')
              }

              return response.json()
          })
          .then((data) => {
              setHomeData(data)
          })
          .catch((error) => {
              console.error('API Error:', error)
              setError(error.message)
          })
          .finally(() => {
              setLoading(false)
          })
  }, [])

  if (loading) {
    return <p>Loading Home Page...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <main>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{homeData.title}</h1>

          <p>{homeData.description}</p>

          <Link to="/about" className="hero-button">
            Learn More
          </Link>
        </div>
      </section>

      {/* About, Services and Contact Section */}
      <section className="home-sections">

        <div className="section-cards">

            {homeData.sections.map((section, index) => (
                <div className="section-card" key={index}>

                    <h3>{section.title}</h3>

                    <p>{section.description}</p>

                    <Link to={section.link}>
                        Read More →
                    </Link>

                </div>
            ))}

        </div>
      </section>

    </main>
  )
}

export default Home
