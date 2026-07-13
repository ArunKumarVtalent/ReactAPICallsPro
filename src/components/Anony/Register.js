import registerImage from '../../assets/Images/bmwlogo2.png';

export function Register() {
  return (
    <div className="container py-5">
      <div className="row g-4 justify-content-center">
        <div className="col-lg-10">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="row g-0">
              <div className="col-md-5 p-4 p-lg-5 bg-info text-dark d-flex flex-column justify-content-center">
                <h2 className="fw-bold">Create your account</h2>
                <p className="mb-4">Join DriveHub and enjoy tailored travel recommendations and faster access.</p>
                <img src={registerImage} alt="Registration illustration" className="img-fluid rounded-3" />
              </div>
              <div className="col-md-7 p-4 p-lg-5">
                <form className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">First name</label>
                    <input type="text" className="form-control" placeholder="First name" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last name</label>
                    <input type="text" className="form-control" placeholder="Last name" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Email address</label>
                    <input type="email" className="form-control" placeholder="Enter email" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" placeholder="Create password" />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-dark w-100">Register</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;