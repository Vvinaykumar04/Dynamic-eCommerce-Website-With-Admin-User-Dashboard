import './HomeLoader.css';


const HomeLoader = () => {
    return (
        <div className="home-loader">
            <div className="loader-content">
                <h1 className="loader-logo">Errovin</h1>
                <span className="loader-tagline">TIMELESS ELEGANCE</span>

                <div className="loader-spinner"></div>
            </div>
        </div>
    )
}

export default HomeLoader;