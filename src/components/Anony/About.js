import aboutImage from '../../assets/Images/Img2.jpg';

export function About() {
  const values = [
    { title: 'Trusted Service', text: 'We build confidence with careful planning and transparent support.' },
    { title: 'Modern Design', text: 'Every interaction is crafted to feel simple, welcoming, and efficient.' },
    { title: 'Flexible Travel', text: 'Choose plans that fit your pace, your schedule, and your style.' },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4 align-items-center">
        <div className="col-lg-6">
          <img src={aboutImage} alt="About DriveHub" className="img-fluid rounded-4 shadow" />
        </div>
        <div className="col-lg-6">
          <span className="badge bg-info text-dark">About us</span>
          <h2 className="display-6 fw-bold mt-3">We create comfort around every destination.</h2>
          <p className="text-muted lead mt-3">
            DriveHub makes it easy to plan premium travel experiences with elegant design, thoughtful assistance, and seamless digital access.
          </p>
          <div className="row g-3 mt-2">
            {values.map((value) => (
              <div key={value.title} className="col-12">
                <div className="border rounded-3 p-3 bg-white shadow-sm">
                  <h5 className="fw-semibold">{value.title}</h5>
                  <p className="mb-0 text-muted">{value.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;