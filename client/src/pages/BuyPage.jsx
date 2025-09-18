
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '/logo.png';
import { useState, useEffect } from 'react';
import axios from 'axios';
const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [user, setUser] = useState(null);

  // ✅ Check if user is logged in when component loads
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedInUser) {
      alert("You must be logged in to buy products.");
      
        // navigate(`/`);  // Redirect to login page
    } else {
      setUser(loggedInUser);
      setFormData((prev) => ({
        ...prev,
        name: loggedInUser.name || "",
        email: loggedInUser.email || "",
      }));
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handlePayment = async () => {
  //   if (!window.Razorpay) {
  //     alert("Razorpay SDK failed to load. Are you online?");
  //     return;
  //   }

  //   if (!formData.name || !formData.email || !formData.phone || !formData.address) {
  //     alert("Please fill all the fields before proceeding to payment.");
  //     return;
  //   }

  //   const options = {
  //     key: "R7gLyMXVADj6QK",
  //     amount: product.price * 100,
  //     currency: "INR",
  //     name: "My E-Commerce",
  //     description: `Payment for ${product.name}`,
  //     image: "https://your-logo-url.com/logo.png",
  //     handler: function (response) {
  //       alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);

  //       // Save order to localStorage
  //       const existingOrders = JSON.parse(localStorage.getItem("myOrders")) || [];
  //       const newOrder = {
  //         id: Date.now(),
  //         product,
  //         paymentId: response.razorpay_payment_id,
  //         name: formData.name,
  //         address: formData.address,
  //         userId: user.id, // ✅ Save which user placed the order
  //       };
  //       existingOrders.push(newOrder);
  //       localStorage.setItem("myOrders", JSON.stringify(existingOrders));

  //       // Redirect to My Orders page
  //       navigate("/MyOrders");
  //     },
  //     prefill: {
  //       name: formData.name,
  //       email: formData.email,
  //       contact: formData.phone,
  //     },
  //     theme: {
  //       color: "#6366F1",
  //     },
  //   };

  //   const rzp = new window.Razorpay(options);
  //   rzp.open();
  // };

//   const handlePayment = async () => {
//   if (!window.Razorpay) {
//     alert("Razorpay SDK failed to load. Are you online?");
//     return;
//   }

//   if (!formData.name || !formData.email || !formData.phone || !formData.address) {
//     alert("Please fill all the fields before proceeding to payment.");
//     return;
//   }

//   try {
//     // ✅ Step 1: Create Order from backend
//     const orderResponse = await axios.get("http://localhost:5000/api/payment/create-order", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ amount: product.price }), // send amount from product
//     });

//     const orderData = await orderResponse.json();

//     if (!orderData.success) {
//       alert("Failed to create order. Please try again.");
//       return;
//     }

//     const { orderId, amount, currency } = orderData;

//     // ✅ Step 2: Open Razorpay Checkout with orderId
//     const options = {
//       key: "R7gLyMXVADj6QK", // fallback if env not set
//       amount: amount,
//       currency: currency,
//       name: "My E-Commerce",
//       description: `Payment for ${product.name}`,
//       order_id: orderId,
//       handler: async function (response) {
//         try {
//           // Verify payment on backend
//           const verifyResponse = await axios.post(
//             "http://localhost:5000/api/payment/verify-payment",
//             {
//               razorpay_order_id: response.razorpay_order_id,
//               razorpay_payment_id: response.razorpay_payment_id,
//               razorpay_signature: response.razorpay_signature,
//             }
//           );

//           const verifyData = verifyResponse.data;

//           if (verifyData.success) {
//             alert("Payment Verified & Successful!");

//             // Save order to localStorage
//             const existingOrders = JSON.parse(localStorage.getItem("myOrders")) || [];
//             const newOrder = {
//               id: Date.now(),
//               product,
//               paymentId: response.razorpay_payment_id,
//               name: formData.name,
//               address: formData.address,
//               userId: user?.id,
//             };
//             existingOrders.push(newOrder);
//             localStorage.setItem("myOrders", JSON.stringify(existingOrders));

//             navigate("/MyOrders");
//           } else {
//             alert("Payment verification failed!");
//           }
//         } catch (err) {
//           alert("Error verifying payment!");
//         }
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
//   } catch (error) {
//     console.error("Payment Error:", error);
//     alert("Something went wrong during payment!");
//   }
// };

function loadScript(src) {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    }

  async function displayRazorpay() {
    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const result = await axios.post("http://localhost:5000/payment/orders");

    if (!result) {
      alert("Server error. Are you online?");
      return;
    }

    const { amount, id: order_id, currency } = result.data;

    const options = {
      key: "rzp_test_R7qWDWpOgG4fHa", // Enter the Key ID generated from the Dashboard
      amount: amount.toString(),
      currency: currency,
      name: "Soumya Corp.",
      description: "Test Transaction",
      image: logo,
      order_id: order_id,
      handler: async function (response) {
        const data = {
          orderCreationId: order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id,
          razorpaySignature: response.razorpay_signature,
        };

        const result = await axios.post("http://localhost:5000/payment/success", data);

        alert(result.data.msg);
      },
      prefill: {
        name: "Soumya Dey",
        email: "SoumyaDey@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "Soumya Dey Corporate Office",
      },
      theme: {
        color: "#61dafb",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  }
  return (
    <div className="flex flex-col items-center mt-2">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full h-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Checkout</h1>

        {product ? (
          <div className="mb-8">
            <div className="flex items-center gap-6">
              <img
                src={product.image}
                alt={product.name}
                className="w-32 h-32 object-cover rounded-lg"
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-700">{product.name}</h2>
                <p className="text-xl text-indigo-600 font-bold mt-2">₹{product.price}</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-red-500 text-center">No product selected</p>
        )}

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            name="address"
            placeholder="Delivery Address"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          ></textarea>
        </div>

        <button
          onClick={displayRazorpay}
          className="mt-6 w-full bg-indigo-600 text-white text-lg font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Pay with Razorpay
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;



// import { useLocation } from 'react-router-dom';
// import { useState } from 'react';

// const CheckoutPage = () => {
//   const location = useLocation();
//   const product = location.state?.product;
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     address: '',
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handlePayment = async () => {
//   if (!window.Razorpay) {
//     alert("Razorpay SDK failed to load. Are you online?");
//     return;
//   }

//   const options = {
//     key: "R7gLyMXVADj6QK",
//     amount: product.price * 100,
//     currency: "INR",
//     name: "My E-Commerce",
//     description: `Payment for ${product.name}`,
//     image: "https://your-logo-url.com/logo.png",
//     handler: function (response) {
//       alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);

//       // Save order to localStorage
//       const existingOrders = JSON.parse(localStorage.getItem("myOrders")) || [];
//       const newOrder = {
//         id: Date.now(),
//         product,
//         paymentId: response.razorpay_payment_id,
//         name: formData.name,
//         address: formData.address,
//       };
//       existingOrders.push(newOrder);
//       localStorage.setItem("myOrders", JSON.stringify(existingOrders));

//       // Redirect to My Orders page
//       window.location.href = "/my-orders";
//     },
//     prefill: {
//       name: formData.name,
//       email: formData.email,
//       contact: formData.phone,
//     },
//     theme: {
//       color: "#6366F1",
//     },
//   };

//   const rzp = new window.Razorpay(options);
//   rzp.open();
// };


//   return (
//     <div className="  flex flex-col items-center mt-2">
//           <div className="bg-white shadow-lg rounded-2xl p-6 w-full h-auto max-w-3xl">
//               {/* bg-white shadow-lg rounded-xl p-4 w-full max-w-md h-auto min-h-[300px] */}
//         <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Checkout</h1>

//         {product ? (
//           <div className="mb-8">
//             <div className="flex items-center gap-6">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-32 h-32 object-cover rounded-lg"
//               />
//               <div>
//                 <h2 className="text-2xl font-semibold text-gray-700">{product.name}</h2>
//                 <p className="text-xl text-indigo-600 font-bold mt-2">₹{product.price}</p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <p className="text-red-500 text-center">No product selected</p>
//         )}

//         <div className="space-y-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//           />
//           <input
//             type="text"
//             name="phone"
//             placeholder="Phone Number"
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//           />
//           <textarea
//             name="address"
//             placeholder="Delivery Address"
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//           ></textarea>
//         </div>

//         <button
//           onClick={handlePayment}
//           className="mt-6 w-full bg-indigo-600 text-white text-lg font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
//         >
//           Pay with Razorpay
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage;

//