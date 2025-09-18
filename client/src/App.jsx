import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import About from './pages/About.jsx';
import FAQ from './pages/FAQ.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import NavBar from './components/NavBar.jsx';
import CartBadge from './components/CartBadge.jsx';
import Footer from './components/Footer.jsx';
import BuyPage from './pages/BuyPage.jsx';
// import RazorpayPage from './pages/RazorPay.jsx';
export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="h-screen w-full flex flex-col">
            <NavBar />
            <CartBadge />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 pt-32 md:pt-36 pb-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/buy" element={<BuyPage />} />
                {/* <Route path="/CheckoutPage" element={<CheckoutPage />} />CheckoutPage */}
              </Routes>
            </main>
            {/* <RazorpayPage/> */}
            <Footer />
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
