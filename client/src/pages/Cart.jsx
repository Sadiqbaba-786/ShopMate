import { useCart } from '../context/CartContext.jsx';
export default function Cart() {
  const { items, removeItem, clearCart } = useCart();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">Cart is empty.</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border p-3 rounded">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">₹{item.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex items-center justify-between pt-3 border-t mt-3">
            <p className="font-semibold">Total: ₹{total.toFixed(2)}</p>
            <button onClick={clearCart} className="rounded bg-gray-800 px-3 py-2 text-white hover:bg-black">Clear Cart</button>
          </div>
        </div>
      )}
    </section>
  );
}


