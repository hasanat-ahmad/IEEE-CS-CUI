// import React from 'react';

const Events = () => {
  return (
    <section id="events" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">EVENTS AND SESSIONS</h2>
        
        <div className="bg-orange-500 text-white p-6 sm:p-8 rounded-lg mb-12">
          <p className="leading-relaxed text-justify">
            Students at our IEEE Student Branch get the opportunity to participate in a wide range of technical and professional sessions throughout the year. These include hands-on workshops such as Cybersecurity Fundamentals, Introduction to Data Science, and sessions exploring the scope of Machine Learning and Artificial Intelligence. Each session is designed to help students gain practical skills, understand emerging technologies, and strengthen their academic and career foundation. By joining these sessions, students not only learn from experienced mentors but also build confidence, improve problem-solving abilities, and connect with peers who share similar interests. These learning opportunities provide valuable exposure, enhance technical knowledge, and open pathways to future internships, projects, and leadership roles.
          </p>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-12">EVENTS OF 2025</h3>
        
        <div className="grid sm:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="bg-gray-300 w-full sm:w-40 h-40 rounded-lg shadow-md flex-shrink-0"></div>
              <div className="text-center sm:text-left">
                <p className="text-gray-700 leading-relaxed">
                  Our mission is to inspire and empower students to explore, learn, and innovate in the field of computer science and technology. Through interactive sessions, technical workshops, and collaborative projects, we aim to cultivate a community of skilled, creative, and ethical individuals who contribute to technological advancement and societal growth.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;