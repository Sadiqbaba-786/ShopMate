import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Toastify from 'toastify-js';
import "toastify-js/src/toastify.css";

export default function NavBar() {
  const { isAuthenticated, user, logout, loading } = useAuth();
  const displayName = user?.name || user?.username || user?.fullName || user?.email || '';
  const [homeClicked, setHomeClicked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  
  const handleLogout = async () => {
    await logout();
    Toastify({
      text: "Successfully logged out!",
      duration: 3000,
      gravity: "top",
      position: 'left',
      backgroundColor: "#4CAF50",
    }).showToast();
  };

  const handleAboutClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleFAQClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const faqSection = document.getElementById('faq');
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = '/#faq';
    }
  };

  const handleHomeClick = (e) => {

    if (location.pathname === '/') {
      e.preventDefault();
      setHomeClicked(true);
      const homeSection = document.getElementById('home');
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => setHomeClicked(false), 1000);
    } else {
      window.location.href = '/';
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm transition-all duration-300`}>
        <div className="mx-auto px-4 md:px-8 h-16 md:h-14 flex items-center justify-between">
          <div className="flex items-center ml-2 md:ml-4">
            <img src="/logo.png" alt="ShopMate Logo" className="h-10 w-10 md:h-11 md:w-11 object-contain" />
            <h1 className="text-xl md:text-2xl font-semibold italic ml-2">ShopMate</h1>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-sky-600 text-2xl">
              ☰
            </button>
          </div>

          <div className={`hidden md:flex items-center gap-10 ${menuOpen ? 'flex' : 'hidden'}`}>
            <div className='hidden md:flex items-center gap-6 lg:gap-8  mr-8 lg:mr-48'>
              <Link to="/" className={`hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1 ${homeClicked ? 'text-blue-600 scale-110' : ''}`} onClick={handleHomeClick}>
                Home
              </Link>
              <Link to="/about" className="hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1" onClick={handleAboutClick}>
                About
              </Link>
              <Link to="/faq" className="hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1" onClick={handleFAQClick}>
                FAQ
              </Link>
              <Link to="/products" className="hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1">
                Products
              </Link>
              <Link to="/cart" className="hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1">
                Cart
              </Link>
              {isAuthenticated && <Link to="/my-orders" className="hover:text-blue-600 transition-colors duration-200 hover:scale-105 flex items-center gap-1">My Orders</Link>}
            </div>
            {isAuthenticated && !loading ? (
              <>
                {displayName && (
                  <div className="flex items-center px-4 py-2 rounded-md transition-colors  ">
                    Welcome, {displayName}
                  </div>
                )}
                <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors duration-200 hover:scale-105">Logout</button>
              </>
            ) : !loading ? (
              <>
                <Link to="/login" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors duration-200 hover:scale-105">Login</Link>
                <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors duration-200 hover:scale-105">Register</Link>
              </>
            ) : null}
          </div>
        </div>
      </nav>
      {menuOpen && (
        <div className="md:hidden mt-20 bg-white shadow-md">
          <Link to="/" className="block px-4 py-2">Home</Link>
          <Link to="/about" className="block px-4 py-2">About</Link>
          <Link to="/faq" className="block px-4 py-2">FAQ</Link>
          <Link to="/products" className="block px-4 py-2">Products</Link>
          <Link to="/cart" className="block px-4 py-2">Cart</Link>
          {isAuthenticated && <Link to="/my-orders" className="block px-4 py-2">My Orders</Link>}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="ml-4 mb-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded shadow font-semibold transition duration-200">Logout</button>
          ) : (
              <>
                <div className="flex flex-row gap-2">
                  <Link to="/login" className=" ml-4 mb-4  px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded shadow font-semibold transition duration-200">Login</Link>
                  <Link to="/register" className="ml-4 mb-4  px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow font-semibold transition duration-200">Register</Link>
                </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
