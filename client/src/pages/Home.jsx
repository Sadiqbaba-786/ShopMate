import Carousel from '../components/Carousel.jsx';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Handle hash-based navigation for smooth scrolling
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }
    };

    // Check for hash on component mount
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <div id="home" className="">
      {/* Hero Section */}
      <section className="px-2">
        {/* Header Text Section - Above Carousel */}
        <div className="mb-2 px-2 sm:px-4">
          {/* <h1 className="text-3xl  font-bold mb-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-2xl">
            Welcome to ShopMate
          </h1> */}
          {/* <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-4xl max-w-2xl mx-auto text-gray-700 font-semibold leading-tight">
            Discover our latest products and deals.
          </p> */}
        </div>
        
        {/* Carousel Section - Full Width with Minimal Side Margins */}
        <div className="">
          <Carousel
            intervalMs={6000}
            images={[
              { src: '/shirtCarousal.jpg', alt: 'Fashion collection', caption: 'New season, new stylesTravel, with new look',message:'Welcom To ShopMate' },
              { src: '/watchcarousal.jpg', alt: 'Gadgets sale', caption: 'Latest gadgets at best prices',message:'Grab New Collections' },
              { src: '/shoesCarousal.jpg', alt: 'ShirtIMG', caption: 'Find Shoes stock with 20% discount',message:'Buy Every Thing Online'},
            ]}
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-4 sm:space-y-6 px-2 mt-4 sm:mt-8">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">About ShopMate</h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-2">
            Your trusted destination for quality products and exceptional shopping experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-xl sm:text-2xl font-semibold">Our Story</h3>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Founded with a passion for connecting customers with the best products, ShopMate has grown from a small local shop to a trusted online marketplace. We believe in quality, transparency, and customer satisfaction above all else.
            </p>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Our team works tirelessly to curate a selection of products that meet the highest standards, ensuring that every purchase brings value and joy to our customers.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 sm:p-8 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600 text-sm sm:text-base">Happy Customers</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          <div className="text-center p-3 sm:p-4 bg-white rounded-lg shadow-sm border">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Quality Assured</h4>
            <p className="text-gray-600 text-xs sm:text-sm">
              Every product is carefully selected and tested to ensure the highest quality standards.
            </p>
          </div>

          <div className="text-center p-3 sm:p-4 bg-white rounded-lg shadow-sm border">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Fast Delivery</h4>
            <p className="text-gray-600 text-xs sm:text-sm">
              Quick and reliable shipping to get your products to you as soon as possible.
            </p>
          </div>

          <div className="text-center p-3 sm:p-4 bg-white rounded-lg shadow-sm border sm:col-span-2 md:col-span-1">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
              </svg>
            </div>
            <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">24/7 Support</h4>
            <p className="text-gray-600 text-xs sm:text-sm">
              Our customer support team is always here to help you with any questions or concerns.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 text-center">
          <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Our Mission</h3>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-sm sm:text-base px-2">
            To provide our customers with an exceptional shopping experience by offering high-quality products, 
            competitive prices, and outstanding customer service. We strive to be the go-to destination for 
            all your shopping needs, making online shopping simple, secure, and enjoyable.
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Get in Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
            <div className="p-3 bg-white rounded-lg shadow-sm border">
              <div className="text-blue-600 font-semibold mb-1 text-sm sm:text-base">Email</div>
              <div className="text-gray-600 text-xs sm:text-sm">support@shopmate.com</div>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm border">
              <div className="text-blue-600 font-semibold mb-1 text-sm sm:text-base">Phone</div>
              <div className="text-gray-600 text-xs sm:text-sm">+1 (555) 123-4567</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="space-y-4 sm:space-y-6 px-2">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-2">
            Find answers to common questions about our services and products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-3 sm:p-4 border border-blue-200">
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-2">**How do I place an order?**</h3>
            <p className="text-blue-700 text-xs sm:text-sm">
              Browse our products, add items to your cart, and proceed to checkout. You can pay securely with credit card or PayPal.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg p-3 sm:p-4 border border-green-200">
            <h3 className="text-base sm:text-lg font-semibold text-green-800 mb-2">**What is your return policy?**</h3>
            <p className="text-green-700 text-xs sm:text-sm">
              We offer a 30-day return policy for most items. Contact our customer service team for assistance with returns.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-violet-100 rounded-lg p-3 sm:p-4 border border-purple-200">
            <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-2">**How long does shipping take?**</h3>
            <p className="text-purple-700 text-xs sm:text-sm">
              Standard shipping takes 3-5 business days. Express shipping is available for faster delivery at checkout.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-100 rounded-lg p-3 sm:p-4 border border-orange-200">
            <h3 className="text-base sm:text-lg font-semibold text-orange-800 mb-2">**Do you ship internationally?**</h3>
            <p className="text-orange-700 text-xs sm:text-sm">
              Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by location.
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 rounded-lg p-3 sm:p-4 border border-pink-200 sm:col-span-2">
            <h3 className="text-base sm:text-lg font-semibold text-pink-800 mb-2">**Is my payment information secure?**</h3>
            <p className="text-pink-700 text-xs sm:text-sm">
              Absolutely! We use industry-standard SSL encryption to protect your payment information and personal data.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}


