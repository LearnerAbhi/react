import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 py-10 px-5">
      
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          About Us 🚀
        </h1>

        {/* Intro */}
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
          We are passionate developers dedicated to building modern, scalable, and user-friendly applications. 
          Our goal is to create impactful digital experiences.
        </p>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="team"
            className="rounded-xl shadow-lg"
          />

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Who We Are
            </h2>
            <p className="text-gray-600 mb-4">
              We specialize in web development using modern technologies like React, Tailwind CSS, and Node.js. 
              Our team focuses on writing clean code and delivering high-quality solutions.
            </p>

            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Our Mission
            </h2>
            <p className="text-gray-600">
              To empower businesses and individuals with innovative digital solutions that enhance productivity 
              and user experience.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 text-center">
          
          <div className="p-4 bg-gray-100 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-600">50+</h3>
            <p className="text-gray-600">Projects</p>
          </div>

          <div className="p-4 bg-gray-100 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-600">20+</h3>
            <p className="text-gray-600">Clients</p>
          </div>

          <div className="p-4 bg-gray-100 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-600">5+</h3>
            <p className="text-gray-600">Years Experience</p>
          </div>

          <div className="p-4 bg-gray-100 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-600">100%</h3>
            <p className="text-gray-600">Satisfaction</p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default About