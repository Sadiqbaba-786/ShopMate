import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
const mockProducts = [
  { id: 'p1', name: 'T-Shirt', price: 799, image: '/tshirt.jpeg' },
  { id: 'p2', name: 'Sneakers', price: 2499, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p3', name: 'Backpack', price: 1599, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p4', name: 'Watch', price: 3499, image: 'https://images.unsplash.com/photo-1519751138087-5a3a3ac4513b?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p5', name: 'Headphones', price: 1999, image: 'https://images.unsplash.com/photo-1518449007433-6f7f1a3d93df?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p6', name: 'Sunglasses', price: 899, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p7', name: 'Jacket', price: 2799, image: 'https://images.unsplash.com/photo-1520975708797-3fd56a20b3fd?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p8', name: 'Cap', price: 399, image: 'https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p9', name: 'Laptop Bag', price: 1899, image: 'https://images.unsplash.com/photo-1518893494013-481c1d8ed3fd?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p10', name: 'Wallet', price: 699, image: 'https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p11', name: 'Belt', price: 499, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p12', name: 'Formal Shoes', price: 3199, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p13', name: 'Casual Shirt', price: 1199, image: 'https://images.unsplash.com/photo-1520975693410-001d74c7e8b8?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p14', name: 'Jeans', price: 1699, image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p15', name: 'Sports Watch', price: 2899, image: 'https://images.unsplash.com/photo-1519751138087-5a3a3ac4513b?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p16', name: 'Smartphone Case', price: 299, image: 'https://images.unsplash.com/photo-1510554310709-f60a43b3a4aa?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p17', name: 'Bluetooth Speaker', price: 1499, image: 'https://images.unsplash.com/photo-1518449007433-6f7f1a3d93df?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p18', name: 'Gym Bag', price: 1399, image: 'https://images.unsplash.com/photo-1571907480495-9da2ce6e0e87?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p19', name: 'Travel Adapter', price: 899, image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p20', name: 'Power Bank', price: 1199, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop' },
];

export default function Products() {
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();


  const handleBuy = (product) => {
    navigate('/buy', { state: { product } });
  };

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {mockProducts.map((product) => (
          <div key={product.id} className="border rounded-md overflow-hidden flex flex-col bg-white">
            {product.image && (
              <img src={product.image} alt={product.name} className="h-40 w-full object-cover" />
            )}
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-gray-600 mb-3">₹{product.price.toFixed(2)}</p>

              {/* Buy button (fixed) */}
              <button
                onClick={() => handleBuy(product)}
                className="mt-auto mb-2 inline-flex items-center justify-center rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700"
              >
                Buy
              </button>

              {/* Add to cart button */}
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    alert('Please register to add products to the cart.');
                    return;
                  }
                  addItem(product);
                }}
                className="inline-flex items-center justify-center rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}