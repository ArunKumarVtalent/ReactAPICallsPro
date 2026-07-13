import profileImage from '../../assets/Images/bmwlogo.png';
import { Navigate } from 'react-router-dom';

export function Profile() {
  const logged = sessionStorage.getItem('IsAuthenticated');
  const role = sessionStorage.getItem('UserRole');

  if (!logged || logged !== 'True' || !role) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="card border-0 shadow-sm rounded-4 p-4 text-center">
          <img src={profileImage} alt="Profile avatar" className="rounded-circle mx-auto mb-3" style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
          <h4 className="fw-bold">Alex Johnson</h4>
          <p className="text-muted mb-3">Premium member</p>
          <span className="badge bg-info text-dark">Verified Account</span>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h4 className="fw-bold mb-4">Personal information</h4>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full name</label>
              <input type="text" className="form-control" defaultValue="Alex Johnson" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" defaultValue="alex@example.com" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input type="text" className="form-control" defaultValue="+91 98765 43210" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Location</label>
              <input type="text" className="form-control" defaultValue="Mumbai, India" />
            </div>
            <div className="col-12">
              <label className="form-label">Bio</label>
              <textarea className="form-control" rows="4" defaultValue="Travel enthusiast and long-time premium member."></textarea>
            </div>
            <div className="col-12">
              <button className="btn btn-dark">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;