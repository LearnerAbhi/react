import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center p-6">
      
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden">
      
      
        <div className="bg-indigo-600 text-white p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Contact Us 📞</h2>
          <p className="text-gray-200 mb-6">
            Have any questions or feedback? We'd love to hear from you. Fill out the form and we’ll get back to you soon.
          </p>

          <div className="space-y-3 text-sm">
            <p>📍 Punjab, India</p>
            <p>📧 abhiraj41261@gmail.com.com</p>
            <p>📱 +91 9135449351</p>
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-semibold mb-6 text-gray-800">Send Message</h3>

          <form className="flex flex-col gap-4">
            
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>

            <button className="bg-indigo-500 text-white py-3 rounded-lg hover:bg-indigo-600 transition duration-300">
              Send Message 🚀
            </button>

          </form>
        </div>

      </div>

    </div>
  )
}

export default Contact