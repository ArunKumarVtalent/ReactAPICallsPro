import { Link, Navigate } from 'react-router-dom';

export function Dashboard() {
  const logged = sessionStorage.getItem('IsAuthenticated');
  const role = sessionStorage.getItem('UserRole');

  if (!logged || logged !== 'True' || !role) {
    return <Navigate to="/login" replace />;
  }

  const stats = [
    { title: 'Active Plans', value: '3', text: 'Premium subscriptions live right now.' },
    { title: 'Profile Completion', value: '87%', text: 'You are almost ready for full access.' },
    { title: 'Recent Updates', value: '12', text: 'New messages and actions this month.' },
  ];

  return (
    <div>
      <div className="row g-4 mb-4">
        {stats.map((item) => (
          <div key={item.title} className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body">
                <h6 className="text-muted">{item.title}</h6>
                <h3 className="fw-bold mt-2">{item.value}</h3>
                <p className="text-muted mb-0">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h4 className="fw-bold mb-3">Your latest activity</h4>
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0">Updated profile information</li>
              <li className="list-group-item px-0">Reviewed account details</li>
              <li className="list-group-item px-0">Completed onboarding checklist</li>
            </ul>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-dark text-white">
            <h5 className="fw-bold">Ready to continue?</h5>
            <p className="text-white-50">Step into your profile or review full account details.</p>
            <Link to="/profile" className="btn btn-info text-dark">Open Profile</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;