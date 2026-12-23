import { Link } from "react-router-dom";

export default function Hero(){
    return(
        <section className="hero">
            <div id="heroCarousel" className="carousel slide carousel-fade"
                    data-bs-ride="carousel" data-bs-interval="5000">

                <div className="carousel-indicators">
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>

                <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?_gl=1*s0jyzx*_ga*MTU4ODIwNDcwNC4xNzg3OTQ5NDk4*_ga_8JE65Q40S6*czE3OTc4NDY0ODkkbzM4JGcxJHQxNzk3ODQ2NTcyJGo2MCRsMCRoMA.." alt="Slide 1"/>
                </div>
                <div className="carousel-item">
                    <img src="https://images.pexels.com/photos/38012587/pexels-photo-38012587.jpeg?_gl=1*x17zlj*_ga*MTU4ODIwNDcwNC4xNzg3OTQ5NDk4*_ga_8JE65Q40S6*czE3OTc4NDY0ODkkbzM4JGcxJHQxNzk3ODQ2Njg0JGoxNCRsMCRoMA.." alt="Slide 2"/>
                </div>
                <div className="carousel-item">
                    <img src="https://images.pexels.com/photos/4940756/pexels-photo-4940756.jpeg?_gl=1*b3a3gd*_ga*MTU4ODIwNDcwNC4xNzg3OTQ5NDk4*_ga_8JE65Q40S6*czE3OTc4NDY0ODkkbzM4JGcxJHQxNzk3ODQ2ODA4JGoyOCRsMCRoMA.." alt="Slide 3"/>
                </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="hero-content">
                <div className="container">
                <h1>Shop till you drop</h1>
                <p className="mt-3 mb-4">Shop at our shop and get the best prices</p>
                <Link to="/categories" className="btn btn-light px-4">Get started</Link>
                </div>
            </div>
            </section>
    )
}