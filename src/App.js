import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Base from './components/Anony/Base';
import Home from './components/Anony/Home';
import Login from './components/Anony/Login';
import Register from './components/Anony/Register';
import About from './components/Anony/About';
import Contact from './components/Anony/Contact';
import SecureBase from './components/Secure/SecureBase';
import Dashboard from './components/Secure/Dashboard';
import Profile from './components/Secure/Profile';
import Details from './components/Secure/Details';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Base />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="index" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route element={<SecureBase />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="details" element={<Details />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
