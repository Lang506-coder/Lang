import React from "react";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto p-6 mt-24">
      {/* Hero/Top Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">About EduWave</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          EduWave is dedicated to providing high-quality online courses, tools, and mentorship
          to help learners reach their full potential. Our mission is to make learning accessible,
          interactive, and engaging for everyone.
        </p>
      </section>

      {/* Our Mission Section */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600">
            To empower learners worldwide with modern education tools and resources.
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600">
            To create a global learning community where knowledge is shared freely and effectively.
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-semibold mb-2">Our Values</h2>
          <p className="text-gray-600">
            Innovation, accessibility, and quality education for everyone.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Sophia Lee", role: "Founder & CEO" },
            { name: "Michael Chan", role: "Lead Instructor" },
            { name: "Ava Nguyen", role: "Product Manager" },
          ].map((member, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition text-center"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
