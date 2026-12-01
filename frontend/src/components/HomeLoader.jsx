import './HomeLoader.css';


const HomeLoader = () => {
    return (
        <div className="home-loader">
            <div className="loader-content">
                <h1 className="loader-logo">ÉLAN</h1>
                <span className="loader-tagline">TIMELESS ELEGANCE</span>

                <div className="loader-spinner"></div>
            </div>
        </div>
    )
}

export default HomeLoader;