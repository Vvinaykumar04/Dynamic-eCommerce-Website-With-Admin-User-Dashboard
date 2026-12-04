import { useState, useEffect } from 'react'
import API_URL from '../config/api';
import HomeLoader from '../components/HomeLoader';
import './About.css'

function About() {

    // useState
    // useEffect
    const [aboutData, setAboutData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');    


    useEffect( () => {
        fetch(`${API_URL}/api/about`)
        .then( response => {
            if (!response.ok ) {
                throw new Error('Failed to fetch About content');
            }

            return response.json();
        })
        .then(data => {
            if( !data.success) {
                throw new Error(data.message || 'Failed to load About content');
            }

            setAboutData(data);
            setLoading(false);
        })
        .catch(error => {
            console.error('About API Error:', error);
            setError('Unable to load About page content.');
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <HomeLoader />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!aboutData || !aboutData.content) {
        return <p>About page content is not available.</p>;
    }

    const content = aboutData.content;
    const sections = aboutData.sections;


  return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">
                <img src={content.hero_image} alt={content.hero_title} />

                <div className="about-hero-content">
                    <h1>{content.hero_title}</h1>
                    <p>{content.hero_subtitle}</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="about-story">
                <div className="about-story-image">
                    <img src={content.story_image} alt={content.story_title} />
                </div>

                <div className="about-story-content">
                    <h2>{content.story_title}</h2>
                    <p>{content.story_description}</p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="about-mission-vision">

                <div className="about-mission">
                    <h2>{content.mission_title}</h2>
                    <p>{content.mission_description}</p>
                </div>

                <div className="about-vision">
                    <h2>{content.vision_title}</h2>
                    <p>{content.vision_description}</p>
                </div>

            </section>

            {/* Dynamic Sections */}
            <section className="about-sections">

                <h2>Why Choose Us</h2>

                <div className="about-sections-container">
                    {sections.map(section => (
                        <div className="about-section-card" key={section.id}>

                            {section.image && (
                                <img
                                    src={section.image}
                                    alt={section.title}
                                />
                            )}

                            <h3>{section.title}</h3>
                            <p>{section.description}</p>

                        </div>
                    ))}
                </div>

            </section>

        </div>
    );
}

export default About;