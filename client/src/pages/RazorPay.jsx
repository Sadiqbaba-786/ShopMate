import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext.jsx";

export default function BuyPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth(); // Assuming user info is stored here
  const product = location.state?.product;

  const handlePayment = async () => {
    try {
      // 1. Create order on backend
      const { data } = await axios.post("http://localhost:5000/orders", {
        amount: product.price * 100, // in paisa
        currency: "INR",
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: "INR",
        name: "My Shop",
        description: `Purchase ${product.name}`,
        order_id: data.id,
        handler: async function (response) {
          try {
            // 2. Verify payment on backend
            await axios.post("http://localhost:5000/verify-payment", response);

            // 3. Store order in backend
            await axios.post("http://localhost:5000/my-orders", {
              userId: user.id,
              product,
              paymentId: response.razorpay_payment_id,
            });

            alert("Payment Successful! Order added.");
            navigate("/my-orders");
          } catch (err) {
            console.error(err);
            alert("Error saving order.");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Error creating order");
    }
  };

  if (!product) {
    return <p>No product selected</p>;
  }

  return (
    <section>
      <h1>Buy {product.name}</h1>
      <p>Price: ₹{product.price}</p>
      <button
        onClick={handlePayment}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Pay Now
      </button>
    </section>
  );
}



// import React, { useState } from "react";

// export default function RazorpayPage({ product }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handlePayment = async () => {
//     if (window.Razorpay) {
//       alert("Razorpay SDK failed to load. Are you online?");
//       return;
//     }
    

//     const options = {
//       key: "R7gLyMXVADj6QK", // Replace with your Razorpay Key ID
//       amount: product.price * 100, // Amount in paise (₹1 = 100 paise)
//       currency: "INR",
//       name: "My E-Commerce",
//       description: `Payment for ${product.name}`,
//       image: "https://your-logo-url.com/logo.png",
//       handler: function (response) {
//         alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);

//         // Save order to localStorage
//         const existingOrders = JSON.parse(localStorage.getItem("myOrders")) || [];
//         const newOrder = {
//           id: Date.now(),
//           product,
//           paymentId: response.razorpay_payment_id,
//           name: formData.name,
//           address: formData.address,
//         };
//         existingOrders.push(newOrder);
//         localStorage.setItem("myOrders", JSON.stringify(existingOrders));

//         // Redirect to My Orders page
//         window.location.href = "/my-orders";
//       },
//       prefill: {
//         name: formData.name,
//         email: formData.email,
//         contact: formData.phone,
//       },
//       theme: {
//         color: "#6366F1",
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return (
//     <div className="p-4 max-w-md mx-auto">
//       <h2 className="text-xl font-bold mb-4">Complete Your Payment</h2>
//       <div className="mb-4">
//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={formData.name}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />
//         <input
//           type="tel"
//           name="phone"
//           placeholder="Phone"
//           value={formData.phone}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />
//         <textarea
//           name="address"
//           placeholder="Delivery Address"
//           value={formData.address}
//           onChange={handleChange}
//           className="border p-2 w-full"
//         />
//       </div>
//       <button
//         onClick={handlePayment}
//         className="bg-indigo-600 text-white px-4 py-2 rounded"
//       >
//         Pay ₹{product.price}
//       </button>
//     </div>
//   );
// }
