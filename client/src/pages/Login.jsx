import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Successfully logged in!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: { marginTop: '50px' }
      });
      navigate('/');
    } catch (err) {
      const apiData = err?.response?.data;
      const msg =
        apiData?.message ||
        apiData?.error ||
        (Array.isArray(apiData?.errors) ? apiData.errors[0]?.msg : undefined) ||
        err?.message ||
        'Login failed';
      setError(msg);
      toast.error(msg, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-2  flex items-center justify-center rounded-md">
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-lg shadow p-6 ">
        <div className="flex items-center gap-2 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-sky-600">
            <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v1.088A4.501 4.501 0 0 0 3 12v3.75c0 1.243 1.007 2.25 2.25 2.25h13.5A2.25 2.25 0 0 0 21 15.75V12a4.501 4.501 0 0 0-3.75-4.162V6.75A5.25 5.25 0 0 0 12 1.5Zm-3 5.25a3 3 0 1 1 6 0v1.06a48.972 48.972 0 0 0-6 0V6.75ZM12 22.5a4.5 4.5 0 0 0 4.028-2.506.75.75 0 0 0-.676-1.094H8.648a.75.75 0 0 0-.676 1.094A4.5 4.5 0 0 0 12 22.5Z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-semibold">Login</h1>
        </div>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
              required
            />
          </div>
          <div className="flex items-center justify-center">
            {loading ? (
              <div className="loader"></div>
            ) : (
              <button disabled={loading} className="w-full rounded bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 disabled:opacity-60">
                {loading ? 'Signing in...' : 'Login'}
              </button>
            )}
          </div>
        </form>
        <p className="mt-3 text-sm text-center">Don't have an account? <Link className="text-sky-600" to="/register">Register</Link></p>
      </div>
    </section>
  );
}
