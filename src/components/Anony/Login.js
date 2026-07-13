import { Link, useNavigate } from 'react-router-dom';
import loginImage from '../../assets/Images/bmwlogo.png';
import { useState, useEffect } from 'react'

export function Login() {
  var [email, setEmail] = useState("")
  var [password, setPasword] = useState("")
  var navigate = useNavigate()

  useEffect(() => {
    const logged = sessionStorage.getItem('IsAuthenticated');
    const role = sessionStorage.getItem('UserRole');

    if (logged === 'True' && role) {
      navigate(role === 'admin' ? '/dashboard' : '/profile');
    }
  }, [navigate]);

  var btnLogin = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password!");
      return;
    }

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/getemployeebyemailandpassword/${email}/${password}`);
      const data = await response.json();

      if (data && data.data !== null) {
        sessionStorage.setItem('IsAuthenticated', 'True');
        sessionStorage.setItem('UserRole', data.role || 'user');
        sessionStorage.setItem('UserData', JSON.stringify(data.data));
        navigate("/dashboard");
      } else {
        alert("Invalid Credentials...!\nPlease register with account...!");
      }
    } catch (error) {
      console.error('Login error:', error);
      alert("An error occurred during login. Please try again.");
    }
  }

  return (
    <div className="container py-5">
      <div className="row g-4 justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="row g-0">
              <div className="col-md-6 bg-dark text-white p-4 p-lg-5 d-flex flex-column justify-content-center">
                <h2 className="fw-bold">Welcome back</h2>
                <p className="text-white-50">Log in to continue planning your next premium ride.</p>
                <img src={loginImage} alt="Brand illustration" className="img-fluid rounded-3 mt-3" />
              </div>
              <div className="col-md-6 p-4 p-lg-5">
                <form onSubmit={btnLogin}>
                  <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} className="form-control" placeholder="Enter email" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" value={password} onChange={(e)=> setPasword(e.target.value)} className="form-control" placeholder="Enter password" />
                  </div>
                  <button type="submit" className="btn btn-dark w-100">Login</button>
                  <p className="small text-muted mt-3 mb-0">
                    New here? <Link to="/register" className="text-decoration-none">Create account</Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;