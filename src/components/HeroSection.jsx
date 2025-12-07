import React from 'react';

const HeroSection = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-orange-50 to-orange-100 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              FROM STUDENTS<br />
              BY STUDENTS<br />
              FOR <span className="italic text-orange-600">STUDENTS</span>
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The IEEE Computer Society is a student-led technical society dedicated to empowering learners through technology and innovation. We aim to guide students in exploring various fields of computer science by organizing workshops, coding competitions, and tech events. Our mission is to build a community of passionate tech enthusiasts who learn, collaborate, and grow together. Through consistent engagement and hands-on projects, we help students bridge the gap between theory and practical skills.
            </p>
          </div>
          <div className="flex justify-center">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500" alt="Students collaborating" className="rounded-lg shadow-lg max-w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;