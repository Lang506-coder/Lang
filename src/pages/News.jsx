import React from "react";
import { Newspaper } from "lucide-react";

export default function News() {
  const newsList = [
    { title: "EduWave Launches New AI Course", desc: "Discover how AI can accelerate your learning and skills development." },
    { title: "New Productivity Tools Released", desc: "Enhance your study and work efficiency with our latest tools." },
    { title: "Global Learning Community Growth", desc: "Join thousands of learners worldwide sharing knowledge and insights." },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 mt-24">
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">Latest News</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Stay updated with EduWave’s latest announcements and educational insights.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        {newsList.map((news, idx) => (
          <div
            key={idx}
            className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3 text-blue-600">
              <Newspaper size={20} />
              <h3 className="font-semibold text-lg">{news.title}</h3>
            </div>
            <p className="text-gray-600">{news.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
