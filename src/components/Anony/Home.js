import { Link } from 'react-router-dom';
import heroImage from '../../assets/Images/Img.jpg';

export function Home() {
  const highlights = [
    { title: 'Luxury Fleet', text: 'Choose from premium vehicles designed for comfort and style.' },
    { title: 'Fast Booking', text: 'Reserve your trip in just a few clicks with a simple flow.' },
    { title: '24/7 Support', text: 'Our concierge team is always ready to assist your journey.' },
  ];

  return (
    <div className="container py-5">
      <section className="row align-items-center g-4 bg-dark text-white rounded-4 overflow-hidden shadow-lg">
        <div className="col-lg-7 p-5">
          <span className="badge bg-info text-dark">New collection</span>
          <h1 className="display-5 fw-bold mt-3">Discover elegant rides and memorable journeys.</h1>
          <p className="lead text-white-50">
            Experience a refined travel platform with premium choices, flexible plans, and a smooth experience for every traveler.
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link to="/register" className="btn btn-info btn-lg">Join Today</Link>
            <Link to="/about" className="btn btn-outline-light btn-lg">Explore More</Link>
          </div>
        </div>
        <div className="col-lg-5 p-0">
          <img src={heroImage} alt="Travel showcase" className="img-fluid h-100 w-100" style={{ objectFit: 'cover', minHeight: '320px' }} />
        </div>
      </section>

      <section className="row g-4 mt-4">
        {highlights.map((item) => (
          <div key={item.title} className="col-md-4">
            <div className="card h-100 border-0 shadow-sm card-hover">
              <div className="card-body p-4">
                <h5 className="card-title fw-semibold">{item.title}</h5>
                <p className="card-text text-muted">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;