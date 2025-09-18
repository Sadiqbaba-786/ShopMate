import { useEffect } from 'react';

export default function FAQ() {
  useEffect(() => {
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

  const faqCategories = [
    {
      title: "Ordering & Payment",
      icon: "🛒",
      questions: [
        {
          question: "How do I place an order?",
          answer: "Browse our products, add items to your cart, and proceed to checkout. You can pay securely with credit card, PayPal, or other supported payment methods. Our checkout process is simple and secure."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through our encrypted payment gateway."
        },
        {
          question: "Is my payment information secure?",
          answer: "Absolutely! We use industry-standard SSL encryption to protect your payment information and personal data. We never store your credit card details and all transactions are processed through secure, PCI-compliant payment processors."
        }
      ]
    },
    {
      title: "Shipping & Delivery",
      icon: "🚚",
      questions: [
        {
          question: "How long does shipping take?",
          answer: "Standard shipping takes 3-5 business days within the continental US. Express shipping (1-2 business days) and overnight shipping are available for faster delivery at checkout. International shipping times vary by location."
        },
        {
          question: "Do you ship internationally?",
          answer: "Yes, we ship to most countries worldwide! International shipping rates and delivery times vary by location. You can view shipping options and costs during checkout. Some restrictions may apply to certain products."
        },
        {
          question: "How much does shipping cost?",
          answer: "Standard shipping is free on orders over $50. Orders under $50 have a flat rate of $5.99. Express and overnight shipping costs are calculated based on your location and order weight."
        }
      ]
    },
    {
      title: "Returns & Refunds",
      icon: "↩️",
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day return policy for most items in their original condition. Some items like electronics and personalized products may have different return terms. Contact our customer service team for assistance with returns."
        },
        {
          question: "How do I return an item?",
          answer: "To return an item, log into your account and go to 'Order History'. Select the order and items you want to return, print a return label, and ship the items back. Refunds are processed within 5-7 business days."
        },
        {
          question: "When will I receive my refund?",
          answer: "Refunds are typically processed within 5-7 business days after we receive your return. The time to appear on your statement depends on your bank or credit card company, usually 3-10 business days."
        }
      ]
    },
    {
      title: "Account & Support",
      icon: "👤",
      questions: [
        {
          question: "How can I create an account?",
          answer: "Creating an account is easy! Click 'Register' in the top navigation, fill in your details, and verify your email. Having an account allows you to track orders, save favorites, and enjoy faster checkout."
        },
        {
          question: "How can I contact customer support?",
          answer: "Our customer support team is available 24/7! You can reach us via email at support@shopmate.com, call us at +1 (555) 123-4567, or use our live chat feature. We typically respond within 2 hours."
        },
        {
          question: "Can I change or cancel my order?",
          answer: "Orders can be modified or cancelled within 1 hour of placement, as long as they haven't been processed for shipping. Contact our customer service team immediately if you need to make changes to your order."
        }
      ]
    },
    {
      title: "Product Information",
      icon: "📦",
      questions: [
        {
          question: "Are your products authentic?",
          answer: "Yes, all our products are 100% authentic and sourced directly from manufacturers or authorized distributors. We never sell counterfeit or replica items. Each product comes with a guarantee of authenticity."
        },
        {
          question: "Do you offer product warranties?",
          answer: "Most products come with manufacturer warranties. Electronics typically have 1-2 year warranties, while other items may have varying warranty periods. Extended warranty options are available for many products."
        },
        {
          question: "Can I see product reviews?",
          answer: "Absolutely! Each product page displays customer reviews and ratings. We encourage our customers to leave honest reviews to help others make informed purchasing decisions."
        }
      ]
    }
  ];

  return (
    <div className=" mt-7 space-y-6 md:space-y-8 px-2 pt-4 md:pt-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-4xl font-bold mb-4 text-gray-800">Frequently Asked Questions</h1>
        <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto px-2">
          Find comprehensive answers to common questions about our services, products, and policies. 
          Can't find what you're looking for? Contact our support team for personalized assistance.
        </p>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-6 md:space-y-8">
        {faqCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="bg-white rounded-lg shadow-sm border p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <span className="text-2xl md:text-3xl">{category.icon}</span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">{category.title}</h2>
            </div>
            
            <div className="space-y-4 md:space-y-6">
              {category.questions.map((faq, faqIndex) => (
                <div key={faqIndex} className="border-l-4 border-blue-500 pl-4 md:pl-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2 md:mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-lg p-6 md:p-8 text-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">Still Have Questions?</h2>
        <p className="text-gray-700 mb-4 md:mb-6 max-w-2xl mx-auto text-sm md:text-base">
          Our customer support team is here to help! We're available 24/7 to answer any questions 
          you might have about our products, services, or policies.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="text-blue-600 font-semibold text-sm md:text-base">support@shopmate.com</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-blue-600 font-semibold text-sm md:text-base">+1 (555) 123-4567</span>
          </div>
        </div>
      </div>
    </div>
  );
}
