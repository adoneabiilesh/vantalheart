export default function FAQsPage() {
  const faqs = [
    {
      category: 'SHIPPING',
      questions: [
        {
          question: 'How long does shipping take?',
          answer: 'We offer free shipping on orders over €80. Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days.'
        },
        {
          question: 'Do you ship internationally?',
          answer: 'Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by destination.'
        },
        {
          question: 'Can I track my order?',
          answer: 'Yes, you will receive a tracking number via email once your order ships. You can track your package using our tracking system.'
        }
      ]
    },
    {
      category: 'RETURNS & EXCHANGES',
      questions: [
        {
          question: 'What is your return policy?',
          answer: 'We offer easy returns within 14 days of delivery. Items must be in original condition with tags attached.'
        },
        {
          question: 'How do I return an item?',
          answer: 'You can initiate a return through your account dashboard or by contacting our customer service team. We\'ll provide you with a prepaid return label.'
        },
        {
          question: 'Can I exchange an item for a different size?',
          answer: 'Yes, we offer free exchanges for different sizes. Simply select the exchange option when processing your return.'
        }
      ]
    },
    {
      category: 'SIZING',
      questions: [
        {
          question: 'How do I find my size?',
          answer: 'We provide detailed size charts for each product. You can find these on the product page or in our size guide section.'
        },
        {
          question: 'Do you offer size recommendations?',
          answer: 'Yes, our customer service team can help you find the perfect fit. Contact us with your measurements and we\'ll recommend the best size.'
        }
      ]
    },
    {
      category: 'PAYMENT',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards, PayPal, Klarna, and other local payment methods depending on your location.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Yes, we use industry-standard encryption to protect your payment information. We never store your full card details.'
        }
      ]
    },
    {
      category: 'PRODUCTS',
      questions: [
        {
          question: 'Are your products authentic?',
          answer: 'Yes, all our products are 100% authentic. We work directly with verified creators and brands.'
        },
        {
          question: 'Do you offer customization?',
          answer: 'Some products can be customized. Look for the customization option on the product page or contact us for more information.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold font-secondary">FAQs</h1>
          <p className="text-gray-600 mt-2">Find answers to common questions</p>
        </div>
      </div>

      {/* FAQs Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {faqs.map((category) => (
            <div key={category.category}>
              <h2 className="text-2xl font-bold font-secondary mb-6">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded">
                    <details className="group">
                      <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                        <span className="font-medium text-gray-900">{faq.question}</span>
                        <svg
                          className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-gray-50 p-8 rounded">
          <h2 className="text-2xl font-bold font-secondary mb-4">STILL HAVE QUESTIONS?</h2>
          <p className="text-gray-600 mb-6">
            Can&apos;t find what you&apos;re looking for? Our customer service team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary">
              CONTACT US
            </button>
            <button className="btn-outline">
              LIVE CHAT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

