import contactImage from '../../assets/Images/Img2.jpg';

export function Contact() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">
            <img src={contactImage} alt="Contact support" className="img-fluid h-100" style={{ objectFit: 'cover' }} />
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <span className="badge bg-info text-dark w-auto">Get in touch</span>
            <h2 className="display-6 fw-bold mt-3">Tell us how we can help.</h2>
            <p className="text-muted lead">Whether you need a quick answer or a tailored plan, we are ready to assist.</p>
            <form className="row g-3 mt-2">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your name" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="name@example.com" />
              </div>
              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="5" placeholder="Write your message here..."></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn-dark px-4">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;