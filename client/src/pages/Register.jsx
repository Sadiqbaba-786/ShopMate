import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ name, email, password });
      toast.success("Successfully registered!", {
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
        'Registration failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center justify-center rounded-md">
      <div className="w-full max-w-md  bg-white/90 backdrop-blur rounded-lg shadow p-6">
        <h1 className=" text-xl md:text-2xl text-orange-500 font-semibold italic text-center">Welcom To ShopMate</h1>
        <div className="flex items-center gap-2 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-sky-600">
            <path d="M12 12c2.899 0 5.25-2.351 5.25-5.25S14.899 1.5 12 1.5 6.75 3.851 6.75 6.75 9.101 12 12 12Zm0 2.25c-3.108 0-9.75 1.563-9.75 4.688V21a.75.75 0 0 0 .75.75h18a.75.75 0 0 0 .75-.75v-2.062c0-3.125-6.642-4.688-9.75-4.688Z" />
          </svg>

          <h1 className="text-2xl font-semibold">Register</h1>
        </div>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
              required
            />
          </div>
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
                {loading ? 'Creating account...' : 'Register'}
              </button>
            )}
          </div>
        </form>
        <p className="mt-3 text-sm text-center">Already have an account? <Link className="text-sky-600" to="/login">Login</Link></p>
      </div>
    </section>
  );
}
