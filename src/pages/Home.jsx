import React from "react";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-6 mt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-12 text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Welcome to EduWave</h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Empower your learning journey with world-class courses, tools, and guidance.
        </p>
        <a
          href="/product"
          className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
        >
          Explore Products
        </a>
      </section>

      {/* Features Section */}
      <section className="text-center mb-16">
        <h2 className="text-4xl font-bold text-blue-600 mb-10">Why Choose EduWave?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Expert Courses</h3>
            <p className="text-gray-600">
              Learn from industry experts with practical, hands-on content.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Smart Tools</h3>
            <p className="text-gray-600">
              Boost your learning efficiency with our innovative tools.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
            <p className="text-gray-600">
              Receive guidance and mentorship to advance your professional journey.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="text-center mb-16">
        <h2 className="text-4xl font-bold text-blue-600 mb-10">What Our Students Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 mb-4">“EduWave transformed my learning experience!”</p>
            <h4 className="font-semibold">– Sophia L.</h4>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 mb-4">“The tools and guidance are top-notch.”</p>
            <h4 className="font-semibold">– Michael C.</h4>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 mb-4">“Highly recommend for anyone wanting to learn effectively.”</p>
            <h4 className="font-semibold">– Ava N.</h4>
          </div>
        </div>
      </section>
    </div>
  );
}
