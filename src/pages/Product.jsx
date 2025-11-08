import React from "react";
import { BookOpen, ShoppingBag, Info } from "lucide-react";

export default function Product() {
  const products = [
    { icon: <BookOpen size={40} />, title: "Online Courses", desc: "Learn from experts across multiple fields." },
    { icon: <ShoppingBag size={40} />, title: "Learning Tools", desc: "Enhance productivity with smart tools." },
    { icon: <Info size={40} />, title: "Career Guidance", desc: "Get guidance to grow your professional path." },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 mt-24">
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">Our Products</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Explore our products designed to boost your learning experience.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        {products.map((item, idx) => (
          <div
            key={idx}
            className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <div className="flex justify-center text-blue-600 mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
