import detailImage from '../../assets/Images/bmwlogo2.png';
import { Navigate } from 'react-router-dom';

export function Details() {
  const logged = sessionStorage.getItem('IsAuthenticated');
  const role = sessionStorage.getItem('UserRole');

  if (!logged || logged !== 'True' || !role) {
    return <Navigate to="/login" replace />;
  }

  const items = [
    { label: 'Account Status', value: 'Active' },
    { label: 'Membership Type', value: 'Premium' },
    { label: 'Last Login', value: '2 hours ago' },
    { label: 'Preferred Plan', value: 'Executive' },
  ];

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h4 className="fw-bold mb-4">Account details</h4>
          <div className="row g-3">
            {items.map((item) => (
              <div key={item.label} className="col-6">
                <div className="border rounded-3 p-3 h-100">
                  <small className="text-muted">{item.label}</small>
                  <div className="fw-semibold mt-1">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <img src={detailImage} alt="Detail illustration" className="img-fluid rounded-3 mb-3" />
          <h5 className="fw-bold">Need a closer look?</h5>
          <p className="text-muted">Review your itemized details and keep your account up to date with one simple dashboard.</p>
        </div>
      </div>
    </div>
  );
}

export default Details;