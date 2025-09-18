
export default function About() {
  return (
    
    <section className=" space-y-6 md:space-y-8  md:px-4 pt-4 md:pt-8">
      <div className="">
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 break-words leading-tight">About ShopMate</h1>
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto px-4 leading-relaxed">
          Your trusted destination for quality products and exceptional shopping experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-semibold">Our Story</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Founded with a passion for connecting customers with the best products, ShopMate has grown from a small local shop to a trusted online marketplace. We believe in quality, transparency, and customer satisfaction above all else.
          </p>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Our team works tirelessly to curate a selection of products that meet the highest standards, ensuring that every purchase brings value and joy to our customers.
          </p>
        </div>
        <div className="bg-gray-100 rounded-lg p-6 md:p-8 text-center">
          <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">500+</div>
          <div className="text-gray-600 text-sm md:text-base">Happy Customers</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <div className="text-center p-4 md:p-6 bg-white rounded-lg shadow-sm border">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-base md:text-lg font-semibold mb-2">Quality Assured</h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Every product is carefully selected and tested to ensure the highest quality standards.
          </p>
        </div>

        <div className="text-center p-4 md:p-6 bg-white rounded-lg shadow-sm border">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h3 className="text-base md:text-lg font-semibold mb-2">Fast Delivery</h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Quick and reliable shipping to get your products to you as soon as possible.
          </p>
        </div>

        <div className="text-center p-4 md:p-6 bg-white rounded-lg shadow-sm border sm:col-span-2 md:col-span-1">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
            </svg>
          </div>
          <h3 className="text-base md:text-lg font-semibold mb-2">24/7 Support</h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Our customer support team is always here to help you with any questions or concerns.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 md:p-8 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-sm md:text-base">
          To provide our customers with an exceptional shopping experience by offering high-quality products, 
          competitive prices, and outstanding customer service. We strive to be the go-to destination for 
          all your shopping needs, making online shopping simple, secure, and enjoyable.
        </p>
      </div>

      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
          <div className="p-3 md:p-4 bg-white rounded-lg shadow-sm border">
            <div className="text-blue-600 font-semibold mb-1 md:mb-2 text-sm md:text-base">Email</div>
            <div className="text-gray-600 text-sm md:text-base">support@shopmate.com</div>
          </div>
          <div className="p-3 md:p-4 bg-white rounded-lg shadow-sm border">
            <div className="text-blue-600 font-semibold mb-1 md:mb-2 text-sm md:text-base">Phone</div>
            <div className="text-gray-600 text-sm md:text-base">+1 (555) 123-4567</div>
          </div>
        </div>
        </div>
        </div>
    </section>
  );
}
