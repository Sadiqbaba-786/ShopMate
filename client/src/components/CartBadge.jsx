import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CartBadge() {
  const { items } = useCart();
  const count = items.length;

  if (count === 0) return null;

  return (
    <Link
      to="/cart"
      aria-label={`Cart items: ${count}`}
      className="fixed top-16 right-4 z-40"
    >
      <div className="relative mt-2 w-12 h-12 rounded-full bg-sky-600 text-white shadow-lg ring-4 ring-amber-300/60 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.382l2.7 10.8a2.25 2.25 0 0 0 2.187 1.7h8.231a2.25 2.25 0 0 0 2.18-1.652l1.71-6.41a.75.75 0 0 0-.724-.938H6.727l-.66-2.64A1.5 1.5 0 0 0 4.618 3.75H2.25Zm5.25 16.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm9-1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
        </svg>
        <span className="absolute -bottom-1 -right-1 min-w-6 h-5 px-1 rounded-full bg-amber-400 text-black text-xs font-bold flex items-center justify-center">
          {count}
        </span>
      </div>
    </Link>
  );
}


