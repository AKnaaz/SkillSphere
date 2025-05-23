import React from 'react';

const developers = [
  {
    name: "Sarah Johnson",
    role: "Full Stack Developer",
    expertise: "React, Node.js, MongoDB",
    image: "https://i.postimg.cc/4yjJRH5q/t3.webp"
  },
  {
    name: "David Lee",
    role: "Frontend Engineer",
    expertise: "Vue.js, Tailwind CSS",
    image: "https://i.postimg.cc/Kjjz22yk/t1.jpg"
  },
  {
    name: "Amina Rahman",
    role: "Backend Specialist",
    expertise: "Express.js, PostgreSQL",
    image: "https://i.postimg.cc/x8mdCPcn/t4.avif"
  },
  {
    name: "Carlos Mendes",
    role: "UI/UX & Web Developer",
    expertise: "Figma, HTML/CSS, JS",
    image: "https://i.postimg.cc/cLwJZhPm/t2.jpg"
  }
];

const TopDevelopers = () => {
  return (
    <section className="my-12 p-6 w-full mx-auto border-2 border-purple-700 rounded-2xl">
      <h2 className="text-2xl text-purple-700 font-bold text-center mb-8">Top 4 Successful Web Developers</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {developers.map((dev, index) => (
          <div key={index} className="bg-white shadow-md rounded-xl p-4 text-center space-y-3 hover:shadow-xl transition">
            <img src={dev.image} alt={dev.name} className="w-24 h-24 rounded-full mx-auto object-cover" />
            <h3 className="text-xl font-semibold">{dev.name}</h3>
            <p className="text-purple-700 font-medium">{dev.role}</p>
            <p className="text-sm text-gray-600">{dev.expertise}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDevelopers;
