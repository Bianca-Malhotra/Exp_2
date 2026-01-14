
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'

import image1 from './assets/imag1.jpg'
import image2 from './assets/image2.jpg'
import wearingHoodies from './assets/wearing-hoodies.webp'

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            UrbanWear
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTogglerDemo02"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Men</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Women</a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" href="#">Sale (Coming Soon)</a>
              </li>
            </ul>

            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search products"
              />
              <button className="btn btn-outline-light" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* SMALL CAROUSEL */}
      <div className="container mt-5 pt-4">
        <div
          id="fashionCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner rounded shadow-sm">

            <div className="carousel-item active">
              <img
                src={image1}
                className="d-block w-100 carousel-img"
                alt="Urban Wear 1"
              />
            </div>

            <div className="carousel-item">
              <img
                src={image2}
                className="d-block w-100 carousel-img"
                alt="Urban Wear 2"
              />
            </div>

            <div className="carousel-item">
              <img
                src={wearingHoodies}
                className="d-block w-100 carousel-img"
                alt="Urban Wear 3"
              />
            </div>

          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#fashionCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#fashionCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="page-content text-center mt-4">
        <h1>UrbanWear Collection</h1>
        <p>Discover modern fashion crafted for everyday style.</p>
      </div>
    </>
  )
}

export default App
